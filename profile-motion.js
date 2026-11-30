const ProfileMotion = (() => {
  const FPS=60;
  const cinematicIds=new Set(['aurielle','lunelle','chrono','veira']);
  const TAU=Math.PI*2;
  // Cycle length, lift, lean, leading and trailing gestures, and effect.
  const rigs={
    aurielle:[5.2,.009,.012, [-.039,-.031,-.14], [.049,-.049,.18], ['feathers',.79,.35,'#ecf8ff']],
    lunelle:[6.4,.006,.010, [-.027,-.044,-.20], [.033,.017,.16], ['petals',.77,.29,'#e6b9ff']],
    chrono:[3.9,.007,.013, [.047,-.036,.23], [-.040,-.016,-.20], ['clock',.73,.47,'#ffdf96']],

    astra:  [5.1,.022,.012, [-.033,-.037,-.15], [.035,-.018,.10], ['constellation',.20,.18,'#ffe4a0']],
    bastion:[3.5,.003,.010, [-.060,-.024,-.17], [.025,.005,.08], ['barrier',.74,.53,'#f5ce7f']],
    cipher: [4.2,.007,.018, [.047,-.028,.25], [.049,.014,.18], ['cards',.36,.27,'#df85ff']],
    glitch: [4.8,.025,.010, [.024,-.043,.14], [-.043,.020,-.19], ['fracture',.80,.23,'#b5a3ff']],
    grom:   [3.9,.003,.018, [-.072,-.016,-.22], [.031,.016,.13], ['shockwave',.24,.56,'#69d9ff']],
    kairos: [5.8,.012,.009, [-.032,-.028,-.17], [.045,-.027,.18], ['clock',.32,.20,'#d18efc']],
    lyra:   [4.5,.009,.020, [.037,-.032,.22], [-.036,.015,-.16], ['song',.76,.24,'#ffe2a1']],
    mila:   [3.3,.008,.026, [.055,-.035,.21], [-.027,-.020,-.16], ['equalizer',.77,.35,'#ff8ace']],
    murr:   [3.7,.004,.022, [.053,-.020,.28], [-.052,-.012,-.22], ['sight',.81,.18,'#ffdf72']],
    nyx:    [5.5,.014,.014, [-.039,-.021,-.20], [.066,-.024,.21], ['shade',.25,.60,'#d3a2ff']],
    phoenix:[5.3,.030,.011, [-.073,-.048,-.21], [.073,-.049,.22], ['feathers',.51,.34,'#ffc173']],
    pixel:  [3.6,.007,.017, [.027,-.047,.22], [-.044,-.023,-.21], ['scan',.68,.23,'#81f9ff']],
    pyro:   [4.7,.021,.013, [-.052,-.026,-.20], [.050,-.032,.20], ['flame',.30,.40,'#ffab65']],
    rain:   [5.2,.010,.012, [-.032,-.041,-.20], [.046,-.021,.20], ['orb',.29,.16,'#8ebdff']],
    raven:  [5.7,.012,.012, [-.045,-.032,-.21], [.052,-.021,.22], ['ravens',.21,.24,'#e29bff']],
    scrap:  [4.4,.004,.016, [.012,-.049,-.22], [.042,-.012,.19], ['weld',.30,.23,'#ffd09a']],
    silas:  [4.1,.004,.020, [.063,-.033,.20], [-.044,-.042,-.23], ['blade',.23,.66,'#9aeaff']],
    sol:    [5.4,.008,.013, [-.040,-.045,-.16], [.049,-.035,.21], ['sun',.23,.20,'#ffe19a']],
    tesla:  [4.3,.005,.015, [-.028,-.041,-.20], [.033,-.034,.18], ['gears',.22,.55,'#9cecff']],
    veira:  [5.6,.009,.015, [.042,-.057,.21], [-.035,-.018,-.20], ['petals',.26,.12,'#ffbadf']],
    volta:  [3.8,.007,.018, [.038,-.041,.21], [-.036,-.020,-.19], ['rail',.80,.20,'#8dfbff']],
    zhar:   [3.4,.004,.024, [-.062,-.020,-.24], [.048,-.032,.19], ['fists',.34,.30,'#ffae70']],
  };
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,t)=>a+(b-a)*t;
  const key=(frames,q)=>{
    const i=q*(frames.length-1);
    const lo=Math.floor(i),f=i-lo;
    return mix(frames[lo],frames[Math.min(lo+1,frames.length-1)],f*f*(3-2*f));
  };
  // Main gestures are timed separately from the head, breathing and fabric.
  const stances={
    aurielle:[0,-.10,.34,.83,.98,.76,.51,.14,0],
    lunelle:[0,.15,.47,.78,.98,.87,.64,.24,0],
    chrono:[0,.34,.91,.16,.67,.92,.33,-.07,0],

    astra:  [0,.06,.28,.72,1,.91,.51,.12,0],
    bastion:[0,-.11,.36,.94,1,.94,.65,.19,0],
    cipher: [0,-.26,-.44,.65,.17,.93,.40,-.11,0],
    glitch: [0,.15,.55,.27,.87,1,.51,.07,0],
    grom:   [0,-.18,.48,1,.84,.43,.57,.06,0],
    kairos: [0,-.06,.21,.37,.69,1,.94,.43,0],
    lyra:   [0,.38,.88,.55,-.24,.20,.72,.16,0],
    mila:   [0,.30,.91,-.32,-.70,.52,.84,.10,0],
    murr:   [0,-.26,-.38,.14,.81,1,.89,.41,0],
    nyx:    [0,-.15,.34,.87,1,.56,-.20,-.12,0],
    phoenix:[0,.04,.52,1,.68,.91,.55,.23,0],
    pixel:  [0,-.20,.87,.32,.55,.74,.18,-.12,0],
    pyro:   [0,-.30,-.49,.13,.99,.83,.43,.14,0],
    rain:   [0,.17,.37,.64,1,.76,.89,.33,0],
    raven:  [0,.05,.28,.61,.94,1,.72,.14,0],
    scrap:  [0,.14,.50,1,.76,.33,-.16,-.06,0],
    silas:  [0,-.12,-.39,-.24,.98,.85,.30,-.15,0],
    sol:    [0,.26,.53,.67,.98,.93,.67,.25,0],
    tesla:  [0,-.23,.60,.89,.34,.71,.31,-.09,0],
    veira:  [0,-.10,.24,.72,1,.75,.37,.09,0],
    volta:  [0,-.21,-.37,.26,.91,.72,.23,-.08,0],
    zhar:   [0,.19,.94,-.45,.74,.18,-.39,.04,0],
  };

  const poses=new Map();
  function reelFor(id){
    if(poses.has(id))return poses.get(id);
    const [seconds,lift,lean,first,second]=rigs[id];
    const cinematic=cinematicIds.has(id);
    const count=Math.round(Math.max(seconds,cinematic?7:5)*FPS);
    const reel=Array.from({length:count},(_,i)=>{
      const phase=i/count, angle=phase*TAU;
      const breath=Math.sin(angle*2-.4);
      const weight=.62*Math.sin(angle)+.38*Math.sin(angle*2+.31);
      const move=key(stances[id],phase);
      const delay=.067+Math.abs(lean)*1.31;
      const follow=key(stances[id],(phase+1-delay)%1);
      const gaze=key(stances[id],(phase+.045)%1);
      const pulse=key(stances[id],(phase+1-delay*1.70)%1);
      return {
        phase,move:move*(cinematic?.85:.35),follow,pulse,breath,gaze,weight,cinematic,
        drift:[cinematic?.003*Math.sin(angle):0,cinematic?.038*Math.cos(angle):0],
        turns:new Float32Array([
          first[0]*move*(cinematic?1.1:.32),first[1]*move*(cinematic?1.1:.32),first[2]*move*(cinematic?1.1:.32),
          second[0]*follow*(cinematic?1:.32),second[1]*follow*(cinematic?1:.32),second[2]*follow*(cinematic?1:.32),
        ]),
      };
    });
    poses.set(id,reel);
    return reel;
  }

  let mesh;
  function createMesh(){
    const canvas=document.createElement('canvas');
    canvas.className='portrait-body';
    canvas.setAttribute('aria-hidden','true');
    const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
    if(!gl)return null;
    const vertex=`
      attribute vec2 uv;
      attribute vec2 position;
      varying vec2 tex;
      uniform vec4 rect;
      void main(){
        tex=uv;
        vec2 xy=rect.xy+rect.zw*position;
        gl_Position=vec4(xy.x*2.0-1.0,1.0-xy.y*2.0,0.0,1.0);
      }`;
    const fragment=`
      precision mediump float;
      varying vec2 tex;
      uniform sampler2D art;
      void main(){gl_FragColor=texture2D(art,tex);}`;
    function shader(type,code){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,code);
      gl.compileShader(shader);
      if(gl.getShaderParameter(shader,gl.COMPILE_STATUS))return shader;
      gl.deleteShader(shader);
      return null;
    }
    const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);
    if(!vs||!fs)return null;
    const program=gl.createProgram();
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
    gl.useProgram(program);

    const coordinates=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,coordinates);
    gl.bufferData(gl.ARRAY_BUFFER,PortraitRig.uv,gl.STATIC_DRAW);
    const uv=gl.getAttribLocation(program,'uv');
    gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
    const positions=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,positions);
    gl.bufferData(gl.ARRAY_BUFFER,PortraitRig.uv.byteLength,gl.DYNAMIC_DRAW);
    const position=gl.getAttribLocation(program,'position');
    gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
    const faces=gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,faces);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,PortraitRig.triangles,gl.STATIC_DRAW);

    const image=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,image);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.uniform1i(gl.getUniformLocation(program,'art'),0);
    const rect=gl.getUniformLocation(program,'rect');
    let lastImage,lastRect;
    canvas.addEventListener('webglcontextlost',event=>{
      event.preventDefault();
      canvas.remove();
      mesh=null;
    });
    canvas.addEventListener('webglcontextrestored',()=>{if(mesh===null)mesh=undefined});
    return {canvas,draw(im,box,points,W,H){
      if(gl.isContextLost())return false;
      if(im!==lastImage){
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
        lastImage=im;
      }
      if(canvas.width!==W||canvas.height!==H){
        canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H);
        lastRect=undefined;
      }
      if(box!==lastRect){
        gl.uniform4f(rect,box.x/W,box.y/H,box.w/W,box.h/H);
        lastRect=box;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,positions);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,points);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES,PortraitRig.triangles.length,gl.UNSIGNED_SHORT,0);
      return true;
    }};
  }

  function fallback(g,im,box,pose){
    g.drawImage(im,box.x+box.w*pose.drift[0]*.4,box.y-box.h*pose.drift[1]*.47,box.w,box.h);
  }

  function star(g,x,y,size){
    g.beginPath();g.moveTo(x-size,y);g.lineTo(x-size*.16,y-size*.23);g.lineTo(x,y-size);
    g.lineTo(x+size*.16,y-size*.23);g.lineTo(x+size,y);g.lineTo(x+size*.16,y+size*.23);
    g.lineTo(x,y+size);g.lineTo(x-size*.16,y+size*.23);g.closePath();g.fill();
  }
  function trace(g,pts){
    g.beginPath();
    pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    g.stroke();
  }
  function orbit(g,r,flat,a,length){
    g.beginPath();g.ellipse(0,0,r,r*flat,-.28,a,a+length);g.stroke();
  }
  function accent(g,b,pose,[kind,u,v,color],positions){
    const {phase,move,drift}=pose;
    const a=phase*TAU,pulse=clamp(Math.abs(move),0,1);
    const [px,py]=positions?PortraitRig.positionAt(positions,u,v):[u+drift[0]*.4,v-drift[1]*.47];
    const x=b.x+b.w*px,y=b.y+b.h*py;
    const size=Math.min(b.w,b.h)*.16;
    g.save();g.translate(x,y);g.scale(size,size);
    g.globalCompositeOperation='screen';
    g.strokeStyle=color;g.fillStyle=color;g.lineWidth=.028;g.lineJoin='round';g.lineCap='round';
    g.globalAlpha=.32+.43*pulse;

    switch(kind){
      case 'constellation':{
        orbit(g,.82,.53,a,4.6);
        const points=Array.from({length:5},(_,i)=>[Math.cos(a+i*1.36)*(.72+i*.06),Math.sin(a+i*1.36)*.50]);
        trace(g,points);
        points.forEach(([sx,sy],i)=>star(g,sx,sy,.065+(i%3)*.024));
        break;
      }
      case 'barrier':
        for(let i=0;i<2;i++){
          const r=.43+.23*i+.28*pulse;
          const pts=Array.from({length:7},(_,j)=>[Math.cos(j*TAU/6)*r,Math.sin(j*TAU/6)*r*1.48]);
          trace(g,pts);
        }
        break;
      case 'cards':
        for(let i=0;i<4;i++){
          g.save();g.rotate(a+i*.52);g.translate(.39+i*.14,0);g.rotate(.4-i*.16);
          g.strokeRect(-.13,-.21,.26,.42);star(g,0,0,.072);g.restore();
        }
        break;
      case 'fracture':
        for(let i=0;i<7;i++){
          const q=a+i*2.399, r=.32+(i%3)*.19+pulse*.24;
          const sx=Math.cos(q)*r,sy=Math.sin(q*2)*.56;
          trace(g,[[sx,sy-.1],[sx+.16,sy+.02],[sx+.04,sy+.17],[sx,sy-.1]]);
        }
        break;
      case 'shockwave':
        for(let i=0;i<3;i++){
          const q=(phase*2+i/3)%1;
          g.globalAlpha=Math.sin(q*Math.PI)*(.15+pulse*.63);
          orbit(g,.25+q*.90,.42,Math.PI*.03,Math.PI*1.22);
        }
        break;
      case 'clock':
      case 'sun':{
        const ticks=kind==='clock'?12:16;
        orbit(g,.73,1,0,TAU);
        for(let i=0;i<ticks;i++){
          const r=i*TAU/ticks+(kind==='sun'?a*.5:0);
          const length=i%4===0?.25:.12;
          trace(g,[[Math.cos(r)*(.65-length),Math.sin(r)*(.65-length)],[Math.cos(r)*.66,Math.sin(r)*.66]]);
        }
        if(kind==='clock')trace(g,[[Math.cos(-a)*.54,Math.sin(-a)*.54],[0,0],[Math.cos(a*2)*.32,Math.sin(a*2)*.32]]);
        else star(g,0,0,.27+.12*pulse);
        break;
      }
      case 'song':
        for(let i=0;i<4;i++){
          const q=(phase+i*.25)%1;
          const nx=q*.85-.28,ny=-q*.96+.2*Math.sin(a+i);
          g.globalAlpha=Math.sin(q*Math.PI)*(.4+pulse*.44);
          g.beginPath();g.ellipse(nx,ny,.086,.060,-.3,0,TAU);g.fill();
          trace(g,[[nx+.067,ny],[nx+.067,ny-.28],[nx+.22,ny-.21]]);
        }
        break;
      case 'equalizer':
        for(let i=0;i<7;i++){
          const bar=.08+Math.abs(Math.sin(a*3+i*.73))*(.27+.32*pulse);
          g.fillRect(.13*i-.40,.48-bar,.068,bar);
        }
        break;
      case 'sight':
        orbit(g,.37,1,a,4.8);
        for(let i=0;i<4;i++){
          g.save();g.rotate(i*TAU/4);trace(g,[[.23,0],[.43,0]]);g.restore();
        }
        star(g,.32+.32*pulse,0,.08+.12*pulse);
        break;
      case 'shade':
      case 'flame':
        for(let i=0;i<4;i++){
          const q=(phase+i/4)%1,k=kind==='shade'?1.28:.65;
          g.globalAlpha=Math.sin(Math.PI*q)*(.25+.42*pulse);
          g.beginPath();g.moveTo(-.35+i*.21,.60-q*k);
          g.bezierCurveTo(-.53+i*.24,.28-q*k,.05+i*.19,.31-q*k,.16*Math.sin(a+i)+i*.14,-q*k);
          g.stroke();
        }
        break;
      case 'petals':
      case 'feathers':
        for(let i=0;i<8;i++){
          const q=(phase+i*.125)%1,side=i%2?1:-1;
          const sx=side*(.20+q*1.38),sy=.97*q-.65;
          g.globalAlpha=Math.sin(q*Math.PI)*(.35+.5*pulse);
          g.beginPath();g.ellipse(sx,sy,kind==='petals'?.095:.06,kind==='petals'?.062:.19,side*(.4+q),0,TAU);g.fill();
        }
        break;
      case 'scan':
        for(let row=0;row<3;row++){
          const q=(phase+row/3)%1,ny=q*.95-.48;
          g.globalAlpha=Math.sin(q*Math.PI)*(.37+.48*pulse);
          for(let j=0;j<5;j++)g.fillRect(j*.23-.52,ny,.055+((row+j)%3)*.032,.033);
        }
        break;
      case 'orb':
        for(let i=0;i<3;i++){
          g.save();g.rotate(a*.3+i*TAU/3);orbit(g,.45+i*.07,.42,a,4.5);g.restore();
        }
        star(g,0,0,.15+.11*pulse);
        break;
      case 'ravens':
        for(let i=0;i<3;i++){
          const q=(phase+i/3)%1,px=.99*q-.53,py=-.82*q+.42;
          g.globalAlpha=Math.sin(q*Math.PI)*(.36+.5*pulse);
          const flap=Math.sin(a*4+i)*.10;
          trace(g,[[px-.24,py-.07-flap],[px-.12,py-.04-flap],[px,py+.06],[px+.13,py-.06-flap],[px+.24,py-.11-flap]]);
        }
        break;
      case 'weld':
        for(let i=0;i<7;i++){
          const q=(phase*2+i/7)%1,theta=-i*.53;
          g.globalAlpha=(1-q)*pulse*.86;
          trace(g,[[q*Math.cos(theta),q*Math.sin(theta)+q*q*.47],[(q+.12)*Math.cos(theta),(q+.12)*Math.sin(theta)+q*q*.47]]);
        }
        star(g,0,0,.08+.14*pulse);
        break;
      case 'blade':
        g.save();g.rotate(-.7+.64*move);
        orbit(g,.89,.65,2.1+pulse*.45,2.35);
        trace(g,[[-.53,.38],[-.36,.17],[-.47,.14],[-.12,-.18],[-.23,-.19],[.23,-.37],[.48,-.67]]);
        g.restore();
        break;
      case 'gears':
        for(let i=0;i<2;i++){
          g.save();g.translate(i*.44,i*.34);g.rotate(a*(i?-2:1));g.scale(i?.67:1,i?.67:1);
          orbit(g,.22,1,0,TAU);
          const teeth=Array.from({length:33},(_,j)=>{
            const r=.43+(j%4<2?.10:0),angle=j*TAU/32;
            return [Math.cos(angle)*r,Math.sin(angle)*r];
          });
          trace(g,teeth);g.restore();
        }
        break;
      case 'rail':
        g.save();g.rotate(-.27);
        for(let i=0;i<3;i++)trace(g,[[-.33,.12*i-.12],[.12,.12*i-.12],[.55+.30*pulse,.07*i-.07]]);
        star(g,.59+.22*pulse,0,.10+.16*pulse);
        g.restore();
        break;
      case 'fists':
        for(let i=0;i<2;i++){
          g.save();g.translate(i*1.93,.12*i);
          g.globalAlpha=(.19+.57*pulse)*(i?.78:1);
          orbit(g,.34+.35*pulse,.62,a+i*2.1,3.9);g.restore();
        }
        break;
    }
    g.restore();
  }

  function mount(fx,id,getImage){
    const g=fx.getContext('2d');
    const scene=null; // Use the same mesh pipeline for all cinematic portraits.
    const reel=reelFor(id),effect=rigs[id][5],binding=PortraitRig.bind(id);
    const layers=id==='veira'?Object.fromEntries(['wing_left','wing_right','body','magic','full'].map(k=>{const image=new Image();image.src='art/veira2_'+k+'.webp';return [k,image]})):null;
    const start=performance.now();
    const baked=new Array(reel.length);
    let lastFrame=-1,lastImage,lastReduced,box;
    let width=fx.clientWidth,height=fx.clientHeight;
    const resize=new ResizeObserver(([entry])=>{
      width=entry.contentRect.width;height=entry.contentRect.height;
    });
    resize.observe(fx);
    function loop(now){
      if(!fx.isConnected){resize.disconnect();return}
      requestAnimationFrame(loop);
      if(!fx.closest('.portrait-full')&&document.querySelector('.portrait-full'))return;
      const original=getImage();
      const im=layers?.full.complete&&layers.full.naturalWidth?layers.full:original;
      if(!im.width||!im.height)return;
      const dpr=Math.min(2,devicePixelRatio||1);
      const W=Math.round(width*dpr),H=Math.round(height*dpr);
      if(!W||!H)return;
      const reduced=settingsMotionOff();
      const elapsed=Math.max(0,now-start);
      const i=reduced?0:Math.floor(elapsed*FPS/1000)%reel.length;
      const resized=fx.width!==W||fx.height!==H;
      if(resized){fx.width=W;fx.height=H}
      if(im!==lastImage)baked.fill(undefined);
      if(resized||im!==lastImage||!box){
        const scale=Math.min(W*.94/im.width,H*.92/im.height),w=im.width*scale,h=im.height*scale;
        box={x:(W-w)/2,y:id==='aurielle'?(H-h)*.51:H-h-H*.04,w,h};
      }
      if(scene?.draw(g,box,now,reduced,im)){
        if(mesh?.canvas.nextElementSibling===fx)mesh.canvas.remove();
        lastFrame=-1;
        return;
      }
      if(!resized&&lastFrame===i&&lastImage===im&&lastReduced===reduced)return;
      lastFrame=i;lastImage=im;lastReduced=reduced;
      g.clearRect(0,0,W,H);
      if(reduced){
        if(mesh?.canvas.nextElementSibling===fx)mesh.canvas.remove();
        g.drawImage(im,box.x,box.y,box.w,box.h);
        return;
      }
      const pose=reel[i];
      // Veira pilot: preserve original anatomy until separate rig layers exist.
      if(id==='veira'){
        if(mesh?.canvas.nextElementSibling===fx)mesh.canvas.remove();
        const t=(elapsed/4600)%1, a=t*TAU;
        const smooth=x=>x*x*(3-2*x);
        const lift=box.h*(t<.58?.045-.09*smooth(t/.58):-.045+.09*smooth((t-.58)/.42));
        const thrust=t<.38||t>.84?0:Math.pow(Math.sin(Math.PI*(t-.38)/.46),2);
        const flap=.018*Math.sin(a)+.055*thrust; // Root-locked feather motion, not whole-wing rotation.
        const floorY=box.y+box.h*.956;
        g.save();g.translate(box.x+box.w*.47,floorY);g.scale(1,.24);g.rotate(elapsed*.00065);g.strokeStyle='#e9aaff';g.shadowColor='#c86cff';g.shadowBlur=8*dpr;g.lineWidth=1.5*dpr;
        const radius=box.w*.31;for(const r of [1,.86,.55]){g.beginPath();g.arc(0,0,radius*r,0,TAU);g.stroke();}for(let j=0;j<12;j++){g.save();g.rotate(j*TAU/12);g.beginPath();g.moveTo(radius*.87,0);g.lineTo(radius*.94,-radius*.035);g.lineTo(radius,0);g.lineTo(radius*.94,radius*.035);g.closePath();g.stroke();g.restore();}g.restore();
        if(layers&&['wing_left','wing_right','body','magic','full'].every(k=>layers[k].complete&&layers[k].naturalWidth)){
          const draw=(key,px,py,angle,dy=0)=>{
            g.save();g.translate(box.x,box.y-lift+dy);g.scale(box.w/im.width,box.h/im.height);
            g.translate(px,py);g.rotate(angle);g.translate(-px,-py);
            if(key==='body'&&!layers.cleanBody){
              const img=layers[key], cut=.918, fade=.025;
              const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
              const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
              ctx.globalCompositeOperation='destination-in';
              const grad=ctx.createLinearGradient(0,c.height*(cut-fade),0,c.height*cut);
              grad.addColorStop(0,'#fff');grad.addColorStop(1,'transparent');
              ctx.fillStyle=grad;ctx.fillRect(0,0,c.width,c.height);
              layers.cleanBody=c;
            }
            const src=key==='body'?layers.cleanBody:layers[key];
            if(key==='wing_left'||key==='wing_right'){
              const left=key==='wing_left', sw=src.naturalWidth, sh=src.naturalHeight;
              const n=96;
              for(let k=0;k<n;k++){
                const x=k/n, end=(k+1)/n, mid=(x+end)/2;
                const distance=Math.max(0,Math.min(1,left?(.32-mid)/.32:(mid-.68)/.32));
                const weight=distance*distance*(3-2*distance);
                const offset=im.height*flap*weight;
                g.drawImage(src,x*sw,0,(end-x)*sw,sh,x*im.width,offset,(end-x)*im.width+.45,im.height);
              }
            }else g.drawImage(src,0,0,im.width,im.height);
            g.restore();
          };
          g.save();g.translate(box.x,box.y);g.drawImage(layers.magic,0,0,box.w,box.h);g.restore();
          draw('wing_left',im.width*.33,im.height*.16,0);
          draw('wing_right',im.width*.69,im.height*.16,0);
          draw('body',im.width*.5,im.height*.5,0);
          // Ground effect is drawn behind the character.
        }else g.drawImage(im,box.x,box.y-lift,box.w,box.h);
        accent(g,{...box,y:box.y-lift},pose,effect,null);
        // Independent magical swallows, with articulated wing silhouettes.
        for(let j=0;j<4;j++){
          const q=elapsed*.00085+j*TAU/4, x=box.x+box.w*(.5+.43*Math.cos(q)), y=box.y+box.h*(.46+.23*Math.sin(q*2+j));
          const dir=Math.sin(q)>0?-1:1, flap=Math.sin(elapsed*.012+j*2), z=box.w*(.035+.012*Math.sin(q));
          g.save();g.translate(x,y);g.scale(dir*z,z);g.rotate(.18*Math.cos(q));g.shadowColor='#f29aff';g.shadowBlur=8*dpr;g.fillStyle='#ffd5ff';
          g.beginPath();g.moveTo(1,0);g.quadraticCurveTo(.1,-.35,-.5,0);g.lineTo(-1,.35);g.lineTo(-.45,.05);g.lineTo(-1,-.28);g.quadraticCurveTo(.1,.35,1,0);g.fill();
          for(const side of [-1,1]){g.beginPath();g.moveTo(.25,0);g.quadraticCurveTo(-.05,side*(.65+.3*flap),-.85,side*(1.05+.45*flap));g.quadraticCurveTo(-.4,side*.25,-.35,0);g.fill();}
          g.restore();
          for(let k=1;k<=5;k++){const p=q-k*.045;g.save();g.globalAlpha=(6-k)*.09;g.fillStyle='#f5aaff';g.beginPath();g.arc(box.x+box.w*(.5+.43*Math.cos(p)),box.y+box.h*(.46+.23*Math.sin(p*2+j)),(6-k)*.45*dpr,0,TAU);g.fill();g.restore();}
        }
        for(let j=0;j<9;j++){const p=(elapsed*.00012+j/9)%1;g.save();g.translate(box.x+box.w*(.5+.43*Math.sin(j*2.4+p*5)),box.y+box.h*(.9-p*.65));g.rotate(p*TAU+j);g.globalAlpha=Math.sin(p*Math.PI)*.65;g.fillStyle='#f4a3d9';g.beginPath();g.ellipse(0,0,3*dpr,1.4*dpr,0,0,TAU);g.fill();g.restore();}
        return;
      }
      if(mesh===undefined){
        try{mesh=createMesh()}catch{mesh=null}
      }
      if(mesh&&mesh.canvas.nextElementSibling!==fx)fx.before(mesh.canvas);
      const vertices=mesh?(baked[i]||=PortraitRig.deform(binding,pose,box.w/box.h).slice()):null;
      const rendered=mesh?.draw(im,box,vertices,W,H);
      if(!rendered)fallback(g,im,box,pose);
      if(pose.cinematic){g.save();g.globalCompositeOperation='screen';const a=pose.phase*TAU;for(let n=0;n<12;n++){const q=(pose.phase+n/12)%1;g.globalAlpha=Math.sin(q*Math.PI)*.38;g.fillStyle=effect[3];star(g,box.x+box.w*(.5+.46*Math.sin(n*2.4+a*.3)),box.y+box.h*(.88-q*.78),2*dpr+Math.sin(q*Math.PI)*2*dpr)}g.restore();}
      if(pose.cinematic)accent(g,box,pose,effect,rendered?vertices:null);
    }
    requestAnimationFrame(loop);
  }

  return {fps:FPS,mount,reelFor};
})();
