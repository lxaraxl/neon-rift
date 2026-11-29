const PortraitRig = (() => {
  const cols=28,rows=36;
  const uv=new Float32Array((cols+1)*(rows+1)*2);
  const triangles=new Uint16Array(cols*rows*6);
  for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++){
    const i=(y*(cols+1)+x)*2;uv[i]=x/cols;uv[i+1]=y/rows;
  }
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const a=y*(cols+1)+x,b=a+cols+1;
    triangles.set([a,a+1,b,a+1,b+1,b],(y*cols+x)*6);
  }

  // Measured on each original portrait: face, torso, wrists, free strands,
  // hanging fabric or wings, and knee. Foot anchors remain at the baseline.
  const landmarks={
    astra:  [[.49,.178],[.55,.312],[.64,.275],[.50,.405],[.18,.365],[.78,.585],[.32,.735],[.67,.430]],
    bastion:[[.43,.115],[.51,.316],[.79,.273],[.32,.443],[.37,.070],[.53,.092],[.27,.558],[.49,.690]],
    cipher: [[.48,.125],[.53,.320],[.34,.228],[.72,.123],[.44,.062],[.67,.219],[.74,.603],[.50,.695]],
    glitch: [[.46,.148],[.51,.292],[.72,.292],[.33,.364],[.15,.409],[.69,.575],[.23,.670],[.66,.472]],
    grom:   [[.47,.106],[.53,.305],[.34,.339],[.72,.310],[.38,.056],[.55,.075],[.76,.649],[.64,.675]],
    kairos: [[.51,.149],[.54,.348],[.68,.247],[.34,.477],[.44,.095],[.57,.106],[.77,.629],[.45,.704]],
    lyra:   [[.47,.114],[.52,.293],[.68,.231],[.31,.328],[.15,.299],[.74,.443],[.31,.659],[.56,.678]],
    mila:   [[.48,.125],[.52,.292],[.75,.343],[.28,.326],[.15,.308],[.71,.221],[.76,.568],[.49,.615]],
    murr:   [[.52,.126],[.52,.327],[.65,.239],[.33,.230],[.43,.084],[.58,.080],[.29,.667],[.58,.691]],
    nyx:    [[.47,.108],[.49,.299],[.62,.196],[.35,.479],[.20,.346],[.71,.406],[.70,.654],[.53,.651]],
    phoenix:[[.50,.168],[.51,.310],[.61,.204],[.32,.327],[.29,.276],[.72,.202],[.72,.618],[.58,.613]],
    pixel:  [[.49,.131],[.50,.315],[.65,.209],[.34,.451],[.41,.084],[.57,.084],[.75,.631],[.56,.672]],
    pyro:   [[.53,.256],[.55,.382],[.34,.388],[.65,.307],[.17,.365],[.80,.385],[.24,.601],[.62,.577]],
    rain:   [[.61,.177],[.53,.340],[.37,.300],[.70,.441],[.54,.118],[.73,.217],[.72,.635],[.48,.694]],
    raven:  [[.52,.156],[.50,.362],[.22,.319],[.65,.443],[.35,.168],[.71,.312],[.73,.642],[.52,.723]],
    scrap:  [[.50,.119],[.51,.335],[.34,.220],[.73,.352],[.35,.075],[.57,.089],[.22,.402],[.57,.700]],
    silas:  [[.48,.111],[.51,.300],[.79,.248],[.30,.452],[.41,.064],[.74,.240],[.66,.558],[.55,.655]],
    sol:    [[.47,.122],[.50,.318],[.31,.342],[.78,.263],[.39,.068],[.57,.084],[.77,.627],[.56,.675]],
    tesla:  [[.48,.111],[.50,.303],[.69,.370],[.33,.205],[.17,.339],[.57,.134],[.67,.684],[.54,.637]],
    volta:  [[.51,.169],[.52,.330],[.70,.223],[.31,.263],[.17,.273],[.77,.337],[.66,.519],[.43,.635]],
    zhar:   [[.51,.126],[.52,.331],[.33,.248],[.68,.263],[.43,.079],[.61,.089],[.73,.603],[.54,.677]],
  };
  const profiles={
    astra:'веер волос и ленты, кисть с посохом, корпус на звезде, согнутое колено',
    bastion:'чёлка, локоть за щитом, кисть с мечом, край плаща, колено под бронёй',
    cipher:'прядь у маски, кисть с картами, противоположная рука, ленты пальто',
    glitch:'две пряди волос, кисть с кристаллом, свободная рука, складки и согнутое колено',
    grom:'волосы и мех у воротника, щитовая рука, свободный локоть, край куртки',
    kairos:'пряди у лица, кисть с песочными часами, рука с клинком, полы пальто',
    lyra:'локоны, микрофон и свободная кисть, ленты платья, перенос опоры',
    mila:'два хвоста, руки у пульта, ритм корпуса, колено и свободные ленты',
    murr:'чёлка, обе кисти на оружии, хвост и край плаща, перенос опоры',
    nyx:'пряди из-под капюшона, руки, две полы накидки, колено',
    phoenix:'пряди и край крыльев, обе руки, перья у бедра, свободная нога',
    pixel:'прядь и воротник, кисть у визора, рука с оружием, край пальто',
    pyro:'волосы под шляпой, раскрытая ладонь, кисть у посоха, плащ и колено',
    rain:'чёлка, длинный шарф, рука с посохом и вторая кисть, край пальто',
    raven:'волосы из-под шляпы, кисть с посохом, свободная рука, перья плаща',
    scrap:'чёлка, жест рабочей рукой, ремни и красный шарф, опорное колено',
    silas:'чёлка, шарф, раскрытая ладонь, кисть меча, край плаща и колено',
    sol:'чёлка, рука с жезлом, открытая ладонь, палантин и опорное колено',
    tesla:'хвост волос, обе кисти у инструмента, ремни и колено',
    volta:'две пряди и хвост, кисти у рельсотрона, полу плаща и согнутое колено',
    zhar:'чёлка, две руки в стойке, фалды куртки, перенос опоры между коленями',
  };
  const radii=[[.168,.132],[.208,.284],[.184,.152],[.175,.149],[.202,.218],[.220,.211],[.251,.260],[.154,.190]];
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
  const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
  const baseArea=1/(cols*rows);

  function bind(id){
    const joints=landmarks[id];
    const weights=joints.map(()=>new Float32Array(uv.length/2));
    const pin=new Float32Array(uv.length/2);
    for(let vertex=0;vertex<pin.length;vertex++){
      const u=uv[vertex*2],v=uv[vertex*2+1];
      pin[vertex]=1-smooth((v-.806)/.147);
      const distance=(j,rx,ry)=>Math.hypot((u-j[0])/rx,(v-j[1])/ry);
      const face=distance(joints[0],.135,.116);
      const protect=1-smooth((face-.42)/.72);
      for(let i=0;i<joints.length;i++){
        const d=distance(joints[i],...radii[i]);
        let w=1-smooth((d-.27)/.85);
        if(i===0)w=Math.max(w,protect);
        else w*=1-protect;
        weights[i][vertex]=w;
      }
    }
    return {joints,weights,pin,positions:new Float32Array(uv.length),delta:new Float32Array(uv.length)};
  }

  function controls(pose){
    const {move,pulse,follow,breath,gaze}=pose;
    const a=pose.phase*Math.PI*2;
    const [leadX,leadY,leadAngle,supportX,supportY,supportAngle]=pose.turns;
    return [
      [.006*gaze,-.004*breath-.004*gaze,-.033*gaze],
      [.012*move,-.007*breath,.032*move],
      [.72*leadX,.66*leadY,.46*leadAngle],
      [.66*supportX,.64*supportY,.42*supportAngle],
      [-.018*follow+.006*Math.sin(a*2-.7),.008*follow,.070*follow],
      [.020*pulse+.005*Math.sin(a*2-1.6),-.007*pulse,-.065*pulse],
      [.016*pulse,.010*follow,.065*follow],
      [.008*move,-.010*follow,.044*move],
    ];
  }

  function deform(binding,pose,aspect){
    const {joints,weights,pin,positions,delta}=binding;
    const transforms=controls(pose).map(([x,y,a])=>[x,y,Math.cos(a)-1,Math.sin(a)]);
    const driftX=pose.drift[0]*.40,driftY=-pose.drift[1]*.47;
    for(let v=0;v<pin.length;v++){
      const i=v*2,u=uv[i],y=uv[i+1];
      let dx=0,dy=0,weight=0;
      for(let j=0;j<joints.length;j++){
        const w=weights[j][v];
        if(w===0)continue;
        const [cx,cy]=joints[j],[tx,ty,c,s]=transforms[j];
        const x0=(u-cx)*aspect,y0=y-cy;
        dx+=w*(tx+(c*x0-s*y0)/aspect);
        dy+=w*(ty+s*x0+c*y0);
        weight+=w;
      }
      weight=Math.max(weight,1);
      delta[i]=dx/weight*pin[v];delta[i+1]=dy/weight*pin[v];
    }
    // Bound local compression and expansion in screen-space triangles, including
    // overlapping pieces of the illustration. No triangle can fold or squash.
    let gain=1;
    for(let attempt=0;attempt<7;attempt++){
      for(let i=0;i<uv.length;i+=2){
        positions[i]=uv[i]+driftX+gain*delta[i];
        positions[i+1]=uv[i+1]+driftY+gain*delta[i+1];
      }
      let safe=true;
      for(let i=0;i<triangles.length;i+=3){
        const a=triangles[i]*2,b=triangles[i+1]*2,c=triangles[i+2]*2;
        const area=((positions[b]-positions[a])*(positions[c+1]-positions[a+1])-(positions[b+1]-positions[a+1])*(positions[c]-positions[a]))/baseArea;
        if(area<.79||area>1.23){safe=false;break}
      }
      if(safe)return positions;
      gain*=.66;
    }
    for(let i=0;i<uv.length;i+=2){
      positions[i]=uv[i]+driftX;
      positions[i+1]=uv[i+1]+driftY;
    }
    return positions;
  }

  return {bind,deform,uv,triangles,profiles};
})();
