const EclipseScene = (() => {
  const phases = [
    [0, -1], [260, 0], [950, 1], [1510, 2], [3080, 2], [3570, 3], [4030, 0], [4290, -1],
  ];
  const poseCount=4;
  const transitions=['0-1','1-2','2-3','3-0'];
  const frameMs=1000/60;
  const knee={x:225/576,y:252/384};
  const ease=q=>{const x=Math.max(0,Math.min(1,q));return x*x*(3-2*x)};
  let art;
  function load(){
    const sources=[...Array.from({length:poseCount},(_,index)=>String(index)),...transitions,'lift-base','lift-leg'];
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
      const t=Math.floor((now-begin)/frameMs)*frameMs;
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
        if(from===2&&to===2){
          const sinceHug=t-a;
          const lift=ease((sinceHug-100)/540)*ease((b-t)/500);
          if(lift===0)paint(images[2],1);
          else{
            paint(images['lift-base'],1);
            g.save();
            g.translate(box.x,box.y);
            g.scale(box.w/576,box.h/384);
            g.translate(576*knee.x,384*knee.y);
            g.rotate(lift*.72);
            g.translate(-576*knee.x,-384*knee.y);
            g.drawImage(images['lift-leg'],0,0,576,384);
            g.restore();
          }
        }else if(from===to)paint(images[from],1);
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
          const sample=q*11;
          const frame=Math.floor(sample),weight=sample-frame;
          const paintFrame=(index,alpha)=>{
            g.globalAlpha=alpha;
            g.drawImage(sheet,index%4*width,Math.floor(index/4)*height,width,height,box.x,box.y,box.w,box.h);
          };
          paintFrame(frame,1-weight);
          if(weight>0){
            g.save();
            g.globalCompositeOperation='lighter';
            paintFrame(frame+1,weight);
            g.restore();
          }
        }
      }
      g.globalAlpha=1;
      return true;
    }
    return {draw};
  }
  return {attach};
})();
