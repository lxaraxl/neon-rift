const HeroEffects = (() => {
  const TAU=Math.PI*2;
  function line(g,points,closed=false){
    g.beginPath();
    points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    if(closed)g.closePath();
    g.stroke();
  }
  function poly(g,sides,r,turn=0,flat=1){
    line(g,Array.from({length:sides},(_,i)=>{
      const a=turn+i*TAU/sides;
      return [Math.cos(a)*r,Math.sin(a)*r*flat];
    }),true);
  }
  function arc(g,x,y,rx,ry,a,b){
    g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);g.stroke();
  }
  function draw(g,f,p,dpr){
    const {x,y,h,motif,phase,color,angle,target}=f;
    const charge=phase==='charge';
    const alpha=charge?Math.sin(Math.PI*p)*.68:(1-p)**1.3*.91;
    const side=Math.cos(angle)<0?-1:1;
    const r=.27+p*.50;
    g.save();
    g.translate(target.renderX??x,target.renderY==null?y:target.renderY-h*.51);
    g.scale(h,h);
    g.globalAlpha=alpha;
    g.strokeStyle=color;g.fillStyle=color;
    g.lineWidth=Math.max(dpr/h,.023);
    g.lineCap='round';g.lineJoin='round';
    if(charge){
      g.translate(side*.16,-.20);
      if(['meteor','sunray','orbit','thorn','bloom'].includes(motif))poly(g,4,.13+p*.14,Math.PI*p);
      else if(motif==='ground'||motif==='rivets'||motif==='aegis')poly(g,6,.14+p*.13,Math.PI/6);
      else{
        arc(g,0,0,.15+p*.12,.11+p*.085,0,TAU*(.20+p*.80));
        arc(g,0,0,.09+p*.08,.07+p*.04,Math.PI,Math.PI+Math.PI*p);
      }
      g.restore();return;
    }

    switch(motif){
      case 'thorn':
        g.rotate(angle);
        line(g,[[-r*.58,.17],[-r*.18,-.03],[r*.02,.18],[r*.36,-.29],[r*.57,-.34]]);
        poly(g,4,.19+p*.22,Math.PI/4+p*.32);
        break;
      case 'bloom':
        for(let i=0;i<5;i++){
          g.rotate(TAU/5);
          g.beginPath();g.ellipse(r*.52,0,r*.34,r*.17,0,0,TAU);g.stroke();
        }
        poly(g,5,r*.26,p*.6);
        break;
      case 'blade':
      case 'slice':
      case 'shadow':
      case 'crescent':
      case 'stormcut':
        g.rotate(angle);
        arc(g,0,0,r,r*.56,-1.40+p*.75,1.26+p*.53);
        if(motif!=='blade')arc(g,-.14,.10,r*.68,r*.44,-1.28,1.08);
        break;
      case 'shield':
      case 'aegis':
      case 'rivets':
      case 'ground':
        poly(g,motif==='rivets'?5:6,.30+r*.47,-Math.PI/2,motif==='ground'?.45:1);
        if(motif==='rivets')poly(g,4,.22+p*.17,Math.PI/4);
        if(motif==='ground')line(g,[[-r,.27],[0,.11],[r,.27]]);
        if(motif==='aegis')arc(g,0,.19,r*.93,.20,0,Math.PI);
        break;
      case 'fist':
      case 'shock':
      case 'volcano':
        poly(g,motif==='shock'?5:7,r,angle);
        if(motif==='volcano')line(g,[[-r,.25],[-.14,.02],[-.04,.12],[.21,-.39],[.12,.02],[r,.25]]);
        break;
      case 'cards':
      case 'pixel':
      case 'glitch':
      case 'lock':
        g.rotate(motif==='cards'?side*p*.83:0);
        for(let i=0;i<(motif==='glitch'?4:3);i++){
          const s=.09+(i%2)*.05,c=(i-1.15)*r*.47;
          g.strokeRect(c-s,.21*Math.sin(i*2+p*3)-s,s*2,s*2*(motif==='cards'?1.4:1));
        }
        if(motif==='lock')poly(g,4,r*.66,Math.PI/2);
        break;
      case 'note':
      case 'chorus':
      case 'beat':
      case 'equalizer':
        for(let i=0;i<3;i++)arc(g,0,.16*i,r*(.48+.29*i),r*(.21+i*.10),p*.6,Math.PI*1.87+p*.6);
        if(motif==='equalizer')for(let i=0;i<5;i++)line(g,[[(i-2)*.13,.16],[(i-2)*.13,.10-.24*Math.abs(Math.sin(i*.88+p*7))]]);
        break;
      case 'wing':
      case 'wings':
      case 'feather':
      case 'ravens':
        for(const s of [-1,1]){
          g.save();g.scale(s,1);
          line(g,[[0,.08],[r*.62,-r*.37],[r,-r*.58],[r*.65,-r*.08],[r*.36,-r*.01]]);
          if(motif==='ravens')line(g,[[.25,-.13],[r*.8,-r*.75],[r*1.10,-r*.43]]);
          g.restore();
        }
        break;
      case 'spark':
      case 'star':
      case 'orbit':
      case 'clock':
      case 'sight':
        arc(g,0,0,r,r*(motif==='orbit'?.61:.89),0,TAU);
        for(let i=0;i<(motif==='clock'?8:4);i++){
          const a=i*Math.PI/(motif==='clock'?4:2)+p*.21;
          line(g,[[Math.cos(a)*r*.78,Math.sin(a)*r*.67],[Math.cos(a)*r*1.12,Math.sin(a)*r*.97]]);
        }
        if(motif==='clock')line(g,[[0,-r*.81],[0,0],[r*.6,.12]]);
        break;
      case 'repair':
      case 'weld':
        poly(g,6,r*.77,Math.PI/6);
        line(g,[[-r*.45,0],[r*.45,0]]);
        line(g,[[0,-r*.45],[0,r*.45]]);
        break;
      case 'ember':
      case 'fire':
      case 'meteor':
      case 'sunray':
        for(let i=-1;i<=1;i++){
          const y=i===0?-.76:-.36;
          line(g,[[i*r*.6,.33],[i*r*.42,-.16],[i*r*.54,y*(.5+p*.40)]]);
        }
        arc(g,0,.31,r*.86,.15,0,TAU);
        break;
      case 'rail':
      case 'railfan':
      case 'burst':
      case 'bolt':
      case 'needle':
      case 'orb':
      case 'chain':
        g.rotate(angle);
        line(g,[[-r,.10],[-r*.45,-.06],[-r*.28,.11],[r*.62,-.06],[r,.01]]);
        if(motif!=='needle')arc(g,0,0,r*.64,r*.26,-1.42,1.48);
        break;
    }
    g.restore();
  }
  return {draw};
})();
