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
    aurielle:[[.31,.103],[.38,.265],[.19,.462],[.62,.45],[.31,.33],[.78,.40],[.74,.70],[.36,.68]],
    lunelle:[[.53,.076],[.57,.231],[.77,.172],[.28,.40],[.42,.19],[.36,.43],[.26,.73],[.56,.67]],
    chrono:[[.51,.155],[.54,.272],[.75,.108],[.50,.34],[.24,.39],[.84,.51],[.71,.75],[.52,.64]],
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
    veira:  [[.49,.076],[.53,.237],[.23,.167],[.77,.458],[.28,.469],[.83,.336],[.23,.640],[.61,.617]],
    volta:  [[.51,.169],[.52,.330],[.70,.223],[.31,.263],[.17,.273],[.77,.337],[.66,.519],[.43,.635]],
    zhar:   [[.51,.126],[.52,.331],[.33,.248],[.68,.263],[.43,.079],[.61,.089],[.73,.603],[.54,.677]],
  };
  // Rigid parts painted into a pose are driven by their supporting wrist or torso.
  // [center U, center V, radius U, radius V, supporting control].
  const rigid={
    aurielle:[[.13,.74,.075,.24,2],[.56,.74,.075,.24,3],[.66,.08,.12,.09,5]],
    lunelle:[[.77,.12,.10,.055,2]],
    chrono:[[.78,.19,.070,.084,2],[.45,.31,.10,.12,3]],
    astra:[[.25,.18,.19,.11,2],[.43,.26,.19,.055,2]],
    bastion:[[.77,.55,.17,.31,2],[.27,.66,.05,.23,3],[.49,.33,.12,.14,1]],
    cipher:[[.33,.20,.12,.09,2],[.72,.13,.09,.065,3]],
    glitch:[[.79,.16,.11,.11,2],[.77,.27,.056,.16,2]],
    grom:[[.23,.46,.16,.30,2],[.55,.26,.14,.10,1]],
    kairos:[[.68,.22,.11,.095,2],[.25,.57,.10,.17,3]],
    lyra:[[.72,.20,.085,.09,2]],
    mila:[[.78,.34,.15,.085,2]],
    murr:[[.67,.14,.24,.064,2]],
    nyx:[[.32,.53,.068,.16,3],[.61,.17,.095,.073,2]],
    phoenix:[[.64,.20,.095,.081,2]],
    pixel:[[.68,.19,.11,.10,2],[.32,.52,.08,.15,3]],
    pyro:[[.67,.18,.16,.145,3],[.71,.30,.08,.17,3]],
    rain:[[.26,.18,.10,.14,2],[.33,.36,.06,.16,2]],
    raven:[[.21,.21,.14,.11,2],[.25,.45,.043,.24,2]],
    scrap:[[.76,.26,.18,.23,3],[.46,.36,.12,.11,1]],
    silas:[[.26,.63,.08,.22,3]],
    sol:[[.24,.23,.16,.17,2],[.28,.43,.058,.18,2]],
    tesla:[[.72,.17,.18,.083,2],[.57,.43,.11,.084,1]],
    veira:[[.265,.105,.064,.106,2]],
    volta:[[.73,.21,.20,.088,2]],
    zhar:[[.34,.26,.10,.092,2],[.68,.28,.10,.09,3]],
  };
  const asymmetry={
    aurielle:[.05,.03,.88],lunelle:[.045,.061,1.17],chrono:[-.08,.02,1.10],
    astra:[-.07,.06,.95],bastion:[-.11,.08,.60],cipher:[.09,-.04,.92],glitch:[.06,.07,.91],
    grom:[-.092,.01,.71],kairos:[.06,.06,.78],lyra:[.044,.095,1.02],mila:[-.049,.083,1.17],
    murr:[.067,.024,.64],nyx:[-.068,.067,1.02],phoenix:[.086,-.035,1.17],pixel:[-.042,.083,.91],
    pyro:[-.079,.04,1.01],rain:[.086,.036,.91],raven:[.047,.04,.83],scrap:[-.061,.052,.71],
    silas:[-.101,.053,1.08],sol:[.080,.064,.99],tesla:[-.040,.091,.89],veira:[-.078,.074,1.13],volta:[-.086,.071,.97],zhar:[.072,.055,1.15],
  };
  const profiles={
    aurielle:'оба силуэта, белые и чёрные крылья, синие ленты, плащ и два меча',
    lunelle:'лотос над кистью, пряди, развевающиеся рукава и подол',
    chrono:'песочные часы, кролик, локоны и звёздная мантия',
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
    veira:'раздельный взмах крыльев, ладонь с кристаллом, ленты, волосы и подол',
    volta:'две пряди и хвост, кисти у рельсотрона, полу плаща и согнутое колено',
    zhar:'чёлка, две руки в стойке, фалды куртки, перенос опоры между коленями',
  };
  const radii=[[.168,.132],[.208,.284],[.184,.152],[.175,.149],[.202,.218],[.220,.211],[.251,.260],[.154,.190]];
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
  const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};


  function bind(id){
    const points=landmarks[id];
    const wings=['veira','aurielle'].includes(id);
    const [face,chest,lead,support,,,,knee]=points;
    const [offset,kneeOffset,temper]=asymmetry[id];
    const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    const hips=mid(chest,knee,.61);
    hips[0]+=offset*.21;
    const joints=[...points,hips,mid(chest,lead,.48),mid(chest,support,.43),[knee[0]+offset,knee[1]+kneeOffset]];
    const widths=[...radii,[.168,.162],[.13,.11],[.13,.11],[.112,.145]];
    if(wings){
      joints.push([.22,.36],[.79,.38]);
      widths.push([.24,.36],[.25,.36]);
    }
    const weights=joints.map(()=>new Float32Array(uv.length/2));
    const pin=new Float32Array(uv.length/2);
    for(let vertex=0;vertex<pin.length;vertex++){
      const u=uv[vertex*2],v=uv[vertex*2+1];
      pin[vertex]=1-smooth((v-.827)/.137);
      const distance=(j,rx,ry)=>Math.hypot((u-j[0])/rx,(v-j[1])/ry);
      const protect=1-smooth((distance(face,.135,.116)-.43)/.71);
      let lock=0,anchor=0;
      for(const [x,y,rx,ry,j] of rigid[id]){
        const d=1-smooth((distance([x,y],rx,ry)-.53)/.61);
        if(d>lock){lock=d;anchor=j}
      }
      lock*=1-protect;
      let sum=0;
      for(let i=0;i<joints.length;i++){
        const d=distance(joints[i],...widths[i]);
        let w=1-smooth((d-.28)/.83);
        if(i===0)w=Math.max(w,protect);
        else w*=1-protect;
        weights[i][vertex]=w*(1-lock);
        sum+=weights[i][vertex];
      }
      const normal=Math.max(sum,1-lock);
      for(let i=0;i<joints.length;i++)weights[i][vertex]=normal?weights[i][vertex]/normal*(1-lock):0;
      weights[anchor][vertex]+=lock;
    }
    return {joints,weights,pin,temper,wings,positions:new Float32Array(uv.length),delta:new Float32Array(uv.length)};
  }

  function controls(pose,temper,wings){
    const {move,pulse,follow,breath,gaze,weight}=pose;
    const a=pose.phase*Math.PI*2;
    const [leadX,leadY,leadAngle,supportX,supportY,supportAngle]=pose.turns;
    const parts=[
      [.006*gaze,-.004*breath-.004*gaze,-.033*gaze],
      [.012*move+.009*weight,-.013*breath,.043*weight],
      [.72*leadX,.66*leadY,.46*leadAngle],
      [.66*supportX,.64*supportY,.42*supportAngle],
      [-temper*.025*follow+.008*Math.sin(a*2-.7),.012*follow,.098*temper*follow],
      [.028*temper*pulse+.007*Math.sin(a*2-1.6),-.011*pulse,-.084*temper*pulse],
      [.021*temper*pulse,.012*follow,.092*temper*follow],
      [.009*weight,-.013*follow,.045*move],
      [-.017*weight,.008*breath,-.049*weight],
      [leadX*.38,leadY*.34-.007*breath,leadAngle*.22],
      [supportX*.41,supportY*.36-.006*breath,supportAngle*.26],
      [-.011*weight,.007*follow,-.044*move],
    ];
    if(wings){
      const left=Math.sin(a-.12),right=Math.sin(a-.62);
      const amp=pose.cinematic?1.6:1;
      parts.push([-.010*left*amp,.017*left*amp,.108*left*amp], [.012*right*amp,.019*right*amp,-.104*right*amp]);
    }
    return parts;
  }

  function deform(binding,pose,aspect){
    const {joints,weights,pin,positions,delta,temper,wings}=binding;
    const transforms=controls(pose,temper,wings).map(([x,y,a])=>[x,y,Math.cos(a)-1,Math.sin(a)]);
    const driftX=pose.drift[0]*.40,driftY=-pose.drift[1]*(pose.cinematic?.85:.47);
    for(let v=0;v<pin.length;v++){
      const i=v*2,u=uv[i],y=uv[i+1];
      let dx=0,dy=0;
      for(let j=0;j<joints.length;j++){
        const w=weights[j][v];
        if(w===0)continue;
        const [cx,cy]=joints[j],[tx,ty,c,s]=transforms[j];
        const x0=(u-cx)*aspect,y0=y-cy;
        dx+=w*(tx+(c*x0-s*y0)/aspect);
        dy+=w*(ty+s*x0+c*y0);
      }
      delta[i]=dx*pin[v];delta[i+1]=dy*pin[v];
    }
    // Work in screen units. The norm of a local displacement gradient bounds
    // changes in length even for area-preserving shear. Scale that gradient
    // continuously so adjacent timeline samples never snap between two gains.
    let gain=1;
    for(let i=0;i<triangles.length;i+=6){
      const a=triangles[i]*2,b=triangles[i+1]*2,c=triangles[i+2]*2,d=triangles[i+4]*2;
      gain=Math.min(gain,safeGain(delta,a,b,a,c,aspect),safeGain(delta,c,d,b,d,aspect));
    }
    for(let i=0;i<uv.length;i+=2){
      positions[i]=uv[i]+driftX+gain*delta[i];
      positions[i+1]=uv[i+1]+driftY+gain*delta[i+1];
    }
    return positions;
  }

  function safeGain(field,h0,h1,v0,v1,aspect){
    const xx=(field[h1]-field[h0])*cols,xy=(field[v1]-field[v0])*rows*aspect;
    const yx=(field[h1+1]-field[h0+1])*cols/aspect,yy=(field[v1+1]-field[v0+1])*rows;
    const det=xx*yy-xy*yx;
    const energy=xx*xx+xy*xy+yx*yx+yy*yy;
    const norm=Math.sqrt((energy+Math.sqrt(Math.max(0,energy*energy-4*det*det)))*.5);
    const areaChange=Math.abs(xx+yy)+Math.abs(det);
    return Math.min(1,.175/(norm||1e-8),.205/(areaChange||1e-8));
  }

  function positionAt(positions,u,v){
    const x=clamp(u)*cols,y=clamp(v)*rows;
    const cx=Math.min(cols-1,Math.floor(x)),cy=Math.min(rows-1,Math.floor(y));
    const tx=x-cx,ty=y-cy;
    const a=(cy*(cols+1)+cx)*2,c=a+(cols+1)*2;
    function sample(i){
      const top=positions[a+i]+(positions[a+2+i]-positions[a+i])*tx;
      const bottom=positions[c+i]+(positions[c+2+i]-positions[c+i])*tx;
      return top+(bottom-top)*ty;
    }
    return [sample(0),sample(1)];
  }

  return {bind,deform,positionAt,uv,triangles,profiles};
})();
