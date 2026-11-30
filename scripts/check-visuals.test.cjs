const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const assert=require('node:assert/strict');

function load(file,global,context={}){
  const source=readFileSync(join(__dirname,'..',file),'utf8');
  return vm.runInNewContext(source+'\n'+global,context);
}

test('hero ranks keep their tiers, spend personal shards first and stop at 15',()=>{
  const rank=load('hero-rank.js','HeroRank');
  assert.equal(rank.starter,4);
  assert.equal(rank.summoned,5);
  assert.equal(rank.max,15);
  assert.match(rank.badge(5),/class="hero-rank gold".*★★★★★/);
  assert.match(rank.badge(6),/class="hero-rank red".*★<\/span>/);
  assert.match(rank.badge(10),/class="hero-rank red".*★★★★★/);
  assert.match(rank.badge(11),/class="hero-rank neon".*>11<\/strong>/);
  assert.equal(rank.upgrade({star:5,shards:6},13).ready,false);
  assert.equal(rank.upgrade({star:6,shards:6},14).wildcard,14);
  assert.equal(rank.upgrade({star:5,shards:0},1000).ready,false);
  assert.equal(rank.upgrade({star:5,shards:10}).ready,true);
  assert.equal(rank.upgrade({star:6,shards:10},10).ready,true);
  assert.equal(rank.levelCap(5),100);
  assert.equal(rank.levelCap(6),155);
  assert.equal(rank.levelCap(15),300);
  const price=()=>({gold:120,exp:90});
  const blocked=rank.planLevels({star:5,lvl:100},1e8,1e8,10,price);
  assert.equal(blocked.steps,0);
  const approach=rank.planLevels({star:5,lvl:97},1e8,1e8,300,price);
  assert.equal(approach.steps,3);
  assert.equal(approach.gold,360);
  assert.equal(rank.planLevels({star:6,lvl:100},1e8,1e8,300,price).steps,55);
  assert.equal(rank.planLevels({star:5,lvl:201},1e8,1e8,300,price).steps,0);
  assert.equal(rank.upgrade({star:6,shards:22},14).personal,20);
  assert.equal(rank.upgrade({star:15,shards:9999},9999),null);
});

test('summon odds and pity stay isolated between premium and limited banners',()=>{
  const economy=load('hero-economy.js','HeroEconomy');
  for(const odds of Object.values(economy.rates))
    assert.equal(Object.values(odds).reduce((total,value)=>total+value,0),100);
  assert.equal(economy.roll('prem',.019),'UR');
  assert.equal(economy.roll('prem',.021),'SSR');
  assert.equal(economy.roll('prem',.155),'SSR');
  assert.equal(economy.roll('prem',.16),'SR');
  assert.equal(economy.roll('norm',.03),'SSR');
  assert.equal(economy.roll('prem',.99,{legendary:9}),'SSR');
  assert.equal(economy.roll('prem',.99,{mythic:59,legendary:9,limited:79}),'UR');
  assert.equal(economy.roll('lim',.99,{limited:119,mythic:59,legendary:9}),'LIM');
  assert.equal(economy.roll('lim',.002),'LIM');
  assert.equal(economy.advance('prem','UR',{limited:77,mythic:59}).limited,77);
  assert.equal(economy.advance('lim','LIM',{mythic:53,limited:79}).mythic,53);
  assert.equal(economy.active(economy.event.start-1),false);
  assert.equal(economy.active(economy.event.start),true);
  assert.equal(economy.active(economy.event.end),false);
});

test('the core platform holds both formations and their lunge points',()=>{
  const layout=load('battle-layout.js','BattleLayout');
  for(const [width,height] of [[320,580],[430,910],[740,430]]){
    const floor=layout.floor('ch_core',width,height,{width:720,height:1280});
    for(const side of ['a','e'])for(const home of floor.formation(side,2,3,22)){
      for(const target of [[home.x,home.y],[-90,-10],[width+80,height+140]]){
        const position=floor.project(...target,22);
        assert(position.x>0&&position.x<width);
        assert(position.y>=floor.top&&position.y<=floor.bottom);
      }
    }
    const cover=Math.max(width/720,height/1280);
    const mapEdge=height/2+1280*cover*(.72-.5);
    assert(floor.bottom<=height*.83&&floor.bottom<mapEdge);
  }
});

test('metro keeps the diagonal formation and gives the companion its own space',()=>{
  const layout=load('battle-layout.js','BattleLayout');
  for(const [width,height] of [[320,580],[430,850],[550,1064]]){
    const floor=layout.floor('ch_metro',width,height,{width:916,height:1717});
    const ally=floor.formation('a',2,3,width*.053);
    const enemy=floor.formation('e',2,3,width*.053);
    assert(ally[0].x<ally[1].x&&ally[0].y<ally[1].y);
    assert(ally[2].y<ally[3].y&&ally[3].y<ally[4].y);
    assert(Math.abs(ally[3].x/width-.36)<.055);
    assert(Math.abs(ally[3].y/height-.766)<.02);
    assert(Math.max(...enemy.map(p=>p.y))<Math.min(...ally.map(p=>p.y)));
    const occupied=[...ally,...enemy].map(p=>({...p,height:width*.23,halfWidth:width*.115}));
    const size=width*.104*1.25;
    const pet=floor.companion('a',size,occupied);
    if(width>=430)assert(pet.x<width*.32);
    assert(pet.y<=floor.bottom);
    for(const unit of occupied){
      const separateX=Math.abs(pet.x-unit.x)>size*.59+unit.halfWidth;
      const separateY=pet.y-size>unit.y||pet.y<unit.y-unit.height;
      assert(separateX||separateY);
    }
  }
});

test('the title chase uses the bottom bridge',()=>{
  const layout=load('battle-layout.js','BattleLayout');
  for(const [width,height] of [[320,640],[430,910],[540,750]]){
    const ground=layout.titleGround(width,height,{naturalWidth:720,naturalHeight:1280});
    assert(ground>=height*.79&&ground<=height*.83);
  }
});

test('Bastion faces a foe on either side of the rear angle',()=>{
  const animation=load('combat-animation.js','CombatAnimation');
  const left=animation.facing('bastion',-48,-100);
  const right=animation.facing('bastion',48,-100);
  assert.equal(left.view,'back');
  assert.equal(right.view,'back');
  assert.equal(left.flip,false);
  assert.equal(right.flip,true);
});

test('walk and run clocks follow ground distance in either direction',()=>{
  const animation=load('combat-animation.js','CombatAnimation');
  const size=100;
  assert.equal(animation.strideTime(size*.245/.62,size,'walk'),850);
  assert.equal(animation.strideTime(size*.34/.55,size,'run'),520);
  const a=animation.frameIndex('run',animation.strideTime(0,size,'run'),0);
  const b=animation.frameIndex('run',animation.strideTime(22,size,'run'),0);
  assert.equal(a,0);
  assert(b>a);
});

test('the requested angle stays visible while its action sheet loads',async()=>{
  const atlasRequests=[];
  class PendingImage{
    set src(source){
      this.path=source;
      if(source.includes('-turn.webp')){
        this.naturalWidth=576;
        queueMicrotask(()=>this.onload());
      }else{
        atlasRequests.push(this);
      }
    }
    get src(){return this.path}
  }
  const animation=load('combat-animation.js','CombatAnimation',{
    Image:PendingImage,performance,miniatureSource:()=>null,
  });
  const painted=[];
  const g={drawImage:(source,...args)=>painted.push({source:source.src,x:args[0]})};
  await animation.preload('bastion','back',[]);
  assert.equal(animation.draw(g,'bastion','back','attack',0,.4,100),true);
  assert.equal(animation.draw(g,'bastion','right','attack',0,.4,100),true);
  assert.equal(painted[0].x,192);
  assert.equal(painted[1].x,480);
  assert(painted.every(p=>p.source.includes('-turn.webp')));
  atlasRequests[1].onload();
  assert.equal(animation.draw(g,'bastion','right','attack',0,.5,100),true);
  assert.match(painted.at(-1).source,/actions\/bastion-right\.webp/);
  atlasRequests[0].onload();
});

test('each portrait moves separate regions without folding or crushing the mesh',()=>{
  const read=file=>readFileSync(join(__dirname,'..',file),'utf8');
  const {rig,motion}=vm.runInNewContext(
    read('portrait-rig.js')+'\n'+read('profile-motion.js')+'\n({rig:PortraitRig,motion:ProfileMotion})');
  assert.equal(motion.fps,60);
  assert.equal(Object.keys(rig.profiles).length,25);
  const {uv,triangles}=rig;
  const area=(data,a,b,c)=>(data[b]-data[a])*(data[c+1]-data[a+1])-(data[b+1]-data[a+1])*(data[c]-data[a]);
  for(const id of Object.keys(rig.profiles)){
    const binding=rig.bind(id);
    const reel=motion.reelFor(id);
    let moving=false;
    let first,latest;
    for(const pose of reel){
      const positions=rig.deform(binding,pose,id==='aurielle'?1.47:.659);
      first??=positions.slice();latest=positions;
      moving ||= positions.some((v,i)=>Math.abs(v-uv[i]-(positions[i%2]-uv[i%2]))>.00001);
      for(let i=0;i<triangles.length;i+=3){
        const a=triangles[i]*2,b=triangles[i+1]*2,c=triangles[i+2]*2;
        const ratio=area(positions,a,b,c)/area(uv,a,b,c);
        assert(ratio>=.789&&ratio<=1.231,id+' triangle area '+ratio);
      }
    }
    assert(moving,id+' has distinct poses');
    assert(latest.every((q,i)=>Math.abs(q-first[i])<.0045),id+' closes seamlessly');
  }
});

test('Volta holds a rear diagonal on either flank and uses profile along the same row',()=>{
  const animation=load('combat-animation.js','CombatAnimation');
  assert.equal(animation.facing('volta',93,-106).view,'back');
  assert.equal(animation.facing('volta',-93,106).view,'front');
  assert.equal(animation.facing('volta',190,-106).view,'back');
  assert.equal(animation.facing('volta',-190,-106).view,'back');
  assert.equal(animation.facing('volta',-100,-15).view,'left');
  assert.equal(animation.facing('volta',4,-106).view,'back-alt');
  const left=animation.facing('volta',-32,-125);
  const right=animation.facing('volta',48,-110,left);
  assert.equal(left.sign,-1);
  assert.equal(right.sign,1);
  assert.equal(left.view,'back');
  assert.equal(right.view,'back');
  assert.notEqual(left.flip,right.flip);
});

test('a clan challenge unlocks raid on that stage and repeat submission cannot hit the next boss',async()=>{
  const bosses=load('clan-bosses.js','ClanBosses',{crypto:require('node:crypto').webcrypto});
  const guild={clan:{name:'Дозор',crest:'rift'}};
  const run=bosses.local(guild,'Курьер',()=>{});
  assert.equal(run.status().hp,7200);
  await assert.rejects(run.begin('raid',1));
  const challenge=await run.begin('challenge',1);
  assert.equal((await run.begin('challenge',1)).id,challenge.id);
  const result=await run.finish(challenge.id,7200);
  assert.equal(result.applied,5400);
  assert.equal(result.state.hp,1800);
  const raid=await run.begin('raid',1);
  assert.equal(bosses.raidDamage(result.state.best),4050);
  const clear=await run.finish(raid.id,0);
  assert.equal(clear.applied,1800);
  assert.equal(clear.state.stage,2);
  assert.equal(clear.state.hp,18000);
  assert.equal(clear.state.awards.length,1);
  assert.equal((await run.finish(raid.id,9000)).state.hp,18000);
  assert.equal(run.status().tries,1);
  await assert.rejects(run.begin('raid',2));
});

test('every playable hero has two authored cues and six action atlases',()=>{
  const read=file=>readFileSync(join(__dirname,'..',file),'utf8');
  const {data,motion}=vm.runInNewContext(read('hero-movement.js')+'\n({data:HERO_MOVEMENT_DATA,motion:HeroMovement})');
  const heroIds=[...read('game.js').matchAll(/\{id:'([a-z]+)',name:'[^']+',rar:'[^']+',el:'[^']+',cls:/g)].map(m=>m[1]);
  assert.equal(heroIds.length,25);
  assert.deepEqual(heroIds.toSorted(),Object.keys(data).filter(id=>id!=='vespera').sort());
  assert.equal(new Set(heroIds.map(id=>data[id]).map(([,a])=>JSON.stringify(a[7]))).size,heroIds.length);
  assert.equal(new Set(heroIds.map(id=>data[id]).map(([, ,a])=>JSON.stringify(a[7]))).size,heroIds.length);
  for(const id of heroIds){
    const {attack,ult}=motion.get(id);
    assert(attack.motif!==ult.motif);
    for(const cue of [attack,ult]){
      assert(cue.release>0&&cue.release<.8);
      assert(cue.duration*cue.release+cue.flight<cue.duration);
    }
    for(const view of ['front','front-alt','back','back-alt','left','right']){
      const art=readFileSync(join(__dirname,'..','art','actions',id+'-'+view+'.webp'));
      assert.equal(art.toString('ascii',8,12),'WEBP');
    }
  }
});

test('painted icons use existing assets and fallback gradients stay scoped',()=>{
  const source=readFileSync(join(__dirname,'..','game.js'),'utf8').split('const ART =',1)[0];
  const icons=vm.runInNewContext(source+'\nICON');
  const parse=markup=>Array.from(markup.matchAll(/ id="([^"]+)"/g),match=>match[1]);
  const first=icons.svg('armor'),second=icons.svg('armor');
  const before=parse(first),after=parse(second);
  assert(before.length>0);
  assert(after.every(id=>!before.includes(id)));
  assert(Array.from(first.matchAll(/url\(#([^)]*)\)/g),match=>match[1]).every(id=>before.includes(id)));
  for(const name of ['fire','bolt','vortex','light','shield','thorns','riftKey','portal','rifts','check']){
    const path=icons.svg(name).match(/src="([^"]+)"/)?.[1];
    assert.match(path,/art\/icons\/crest\//);
    const image=readFileSync(join(__dirname,'..',path));
    assert.equal(image.toString('ascii',8,12),'WEBP');
  }
});

 test('expanded clan catalog has twenty progressively stronger bosses',()=>{
  const bosses=load('clan-bosses.js','ClanBosses');
  assert.equal(bosses.stages.length,20);
  assert.equal(new Set(bosses.stages.map(s=>s.attack)).size,20);
  bosses.stages.forEach((s,i)=>{assert.ok(s.cap<=s.max);if(i)assert.ok(s.max>bosses.stages[i-1].max);});
 });
