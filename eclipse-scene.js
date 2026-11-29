const EclipseScene = (() => {
  const phases = [
    [0, -1], [260, 0], [950, 1], [1510, 2], [2550, 2], [3040, 3], [3500, 0], [3760, -1],
  ];
  const poseCount=4;
  const transitions=['0-1','1-2','2-3','3-0'];
  let art;
  function load(){
    const sources=[...Array.from({length:poseCount},(_,index)=>String(index)),...transitions];
    return art??=Promise.all(sources.map(key=>new Promise((resolve,reject)=>{
      const image=new Image();
      image.onload=()=>resolve([key,image]);
      image.onerror=reject;
      image.src=`art/duo/embrace-${key}.webp?v=1`;
    }))).then(entries=>Object.fromEntries(entries)).catch(error=>{art=null;throw error});
  }

  function attach(canvas){
    const button=document.createElement('button');
    button.type='button';
    button.className='eclipse-scene-btn';
    button.textContent='✦ Сцена сестёр';
    canvas.parentNode.append(button);
    let images,begin=null,automaticAt=null,still=false;
    const ready=load().then(frames=>{images=frames;return true}).catch(()=>false);

    function start(at,reduced){
      begin=at;
      automaticAt=null;
      still=reduced;
      button.setAttribute('aria-pressed','true');
      button.textContent=reduced?'Вернуться к портрету':'✦ Остановить сцену';
    }

    function finish(){
      begin=null;
      button.setAttribute('aria-pressed','false');
      button.textContent='✦ Повторить сцену';
    }

    button.setAttribute('aria-pressed','false');
    button.onclick=async ()=>{
      if(begin!==null){finish();return}
      if(!images){
        button.disabled=true;
        const loaded=await ready;
        button.disabled=false;
        if(!loaded){button.textContent='Сцена недоступна';return}
      }
      if(canvas.isConnected)start(performance.now(),settingsMotionOff());
    };

    function draw(g,box,now,reduced,portrait){
      if(!images)return false;
      automaticAt??=now+3900;
      if(begin===null&&!reduced&&!button.dataset.played&&now>=automaticAt)start(now,false);
      if(begin===null)return false;
      button.dataset.played='true';
      const t=now-begin;
      if(!still&&t>=phases.at(-1)[0]){finish();return false}
      g.clearRect(0,0,g.canvas.width,g.canvas.height);
      const paint=(image,opacity)=>{
        g.globalAlpha=opacity;
        g.drawImage(image,box.x,box.y,box.w,box.h);
      };
      if(still||reduced){
        paint(images[2],1);
      }else{
        const index=phases.findIndex(([time])=>time>t);
        if(index<1)return false;
        const [a,from]=phases[index-1],[b,to]=phases[index];
        const q=Math.max(0,Math.min(1,(t-a)/(b-a)));
        if(from===to)paint(images[from],1);
        else if(from<0||to<0){
          const frame=q<.5?from:to;
          paint(frame<0?portrait:images[frame],1);
          const center=box.x+box.w*(.23+.54*q);
          const radius=box.w*.56;
          const light=g.createRadialGradient(center,box.y+box.h*.60,0,center,box.y+box.h*.60,radius);
          light.addColorStop(0,'#fff3d5');
          light.addColorStop(.20,'#ffe3acaa');
          light.addColorStop(1,'#9985ff00');
          g.globalAlpha=Math.sin(Math.PI*q)**2*.72;
          g.fillStyle=light;
          g.fillRect(box.x,box.y,box.w,box.h);
        }else{
          const sheet=images[`${from}-${to}`];
          const width=sheet.width/4,height=sheet.height/3;
          const frame=Math.min(11,Math.floor(q*12));
          g.drawImage(sheet,frame%4*width,Math.floor(frame/4)*height,width,height,box.x,box.y,box.w,box.h);
        }
      }
      g.globalAlpha=1;
      return true;
    }
    return {draw};
  }
  return {attach};
})();
