const TitleChase=(()=>{
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const heroes=['astra','silas','volta','pixel'];
function start(canvas,world,transition){
 const g=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)'),begin=performance.now();
 let raf,dead=false,W=0,H=0,d=1;
 const city=new Image();city.src='art/bg_title_city.webp';
 Promise.all([...heroes.map(id=>CombatAnimation.preload(id,'front',['rest','motion'])),CombatAnimation.preload('mob-golem','front',['rest','motion'])]).catch(()=>{});
 world.style.opacity='0';transition.style.opacity='0';
 const root=canvas.parentElement,caption=document.createElement('div');caption.className='title-story-caption';root.appendChild(caption);
 const stars=Array.from({length:64},(_,i)=>({x:(i*.618033)%1,y:(i*.414213)%1,r:1+i%3}));
 function line(x,y,X,Y,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 function actor(id,x,y,h,t,a){g.save();g.translate(x,y);g.globalAlpha=a;g.shadowColor='#9b77ff';g.shadowBlur=8*d;CombatAnimation.draw(g,id,'front','idle',t,0,h);g.restore()}
 function frame(now){
 if(dead||!canvas.isConnected)return;raf=requestAnimationFrame(frame);
 d=Math.min(devicePixelRatio||1,1.5);let w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);if(!w||!h)return;if(w!==W||h!==H){W=canvas.width=w;H=canvas.height=h}
 const reduced=motion.matches,t=reduced?10:((now-begin)/1000)%18,open=ease((t-3)/4),arrival=ease((t-8)/3),end=ease((t-14)/3),cx=W*.5,cy=H*.49;
 const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#050616');bg.addColorStop(.55,'#23103d');bg.addColorStop(1,'#080914');g.fillStyle=bg;g.fillRect(0,0,W,H);
 if(city.naturalWidth){g.save();g.globalAlpha=1-open*.78;const z=Math.max(W/city.width,H/city.height)*(1+.12*ease(t/4));g.drawImage(city,cx-city.width*z/2,H*.54-city.height*z/2,city.width*z,city.height*z);g.restore()}
 g.save();g.globalCompositeOperation='screen';
 for(const p of stars){g.globalAlpha=(.15+.6*open)*(.65+.35*Math.sin(t*2+p.x*30));g.fillStyle='#b8baff';g.beginPath();g.arc(p.x*W,p.y*H,p.r*d*.65,0,7);g.fill()}
 g.globalAlpha=1;
 const R=Math.min(W*.46,H*.28)*open;
 if(R>1){
 const glow=g.createRadialGradient(cx,cy,0,cx,cy,R*1.6);glow.addColorStop(0,'#e7d5ff');glow.addColorStop(.13,'#8051db');glow.addColorStop(.48,'#462c9b88');glow.addColorStop(1,'#00000000');g.fillStyle=glow;g.fillRect(0,0,W,H);
 for(let j=0;j<4;j++){g.save();g.translate(cx,cy);g.rotate(t*.12*(j%2?1:-1)+j);g.strokeStyle=j%2?'#e1a4ff99':'#72dfff88';g.lineWidth=(1+j*.35)*d;g.setLineDash([12*d,8*d]);g.beginPath();g.ellipse(0,0,R*(.55+j*.13),R*(.85+j*.12),j*.3,0,7);g.stroke();g.restore()}
 for(let i=0;i<12;i++){const a=i*Math.PI/6+.13;const rr=R*(.6+(i%3)*.2);line(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,cx+Math.cos(a+.15)*W,cy+Math.sin(a+.15)*H,'#c7a2ff55',d)}
 }
 g.restore();
 if(open>.1){g.save();g.globalAlpha=open*.65;for(let i=0;i<14;i++){const a=i*2.399+t*.035,r=(.25+(i%5)*.12)*W;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.9;g.fillStyle='#271d4c';g.strokeStyle='#a88ae688';g.beginPath();g.moveTo(x,y-20*d);g.lineTo(x+15*d,y+8*d);g.lineTo(x-9*d,y+25*d);g.closePath();g.fill();g.stroke()}g.restore()}
 if(arrival>0){actor('mob-golem',cx,H*.65,Math.min(W*.72,H*.39),t*1000,arrival*.8);heroes.forEach((id,i)=>actor(id,W*(.17+i*.22),H*(.78+(i%2)*.025),Math.min(W*.25,H*.15),t*1000+i*180,arrival))}
 if(end>0){g.fillStyle='rgba(6,5,20,'+(end*.38)+')';g.fillRect(0,0,W,H)}
 caption.textContent=t<3?'ВРЕМЯ ОСТАНОВИЛОСЬ':t<8?'РЕАЛЬНОСТЬ РАСКОЛОЛАСЬ':t<14?'ИЗ БЕЗДНЫ ПРИШЁЛ ОН':'ПОСЛЕДНЯЯ НАДЕЖДА — ТЫ';
 }
 raf=requestAnimationFrame(frame);return()=>{dead=true;cancelAnimationFrame(raf);caption.remove();CombatAnimation.release()};
}
return {start};
})();