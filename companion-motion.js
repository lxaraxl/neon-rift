// Limb control: influence center XY, joint XY, radii XY, rest angle,
// beats per loop, delay, wind-up angle, release angle. Coordinates follow the art crop.
const COMPANION_MOTION_DATA = {
  "chick":{
    "period":1420,"hover":[0.10,0.055],"cast":[1080,0.62,0.13],"accent":"ember","color":"#ffd074",
    "parts":[[0.16,0.58,0.40,0.60,0.15,0.16,0.31,2,0.00,0.38,-0.68],
             [0.84,0.58,0.60,0.60,0.15,0.16,-0.31,2,0.06,-0.38,0.68],
             [0.50,0.18,0.51,0.38,0.15,0.16,0.12,2,0.21,-0.17,0.23],
             [0.48,0.89,0.50,0.74,0.22,0.12,0.18,2,0.31,0.27,-0.31]]
  },
  "mercury":{
    "period":1810,"hover":[0.11,0.049],"cast":[1170,0.59,0.095],"accent":"mercury","color":"#a5f0ff",
    "parts":[[0.19,0.64,0.40,0.62,0.16,0.16,0.26,2,0.01,0.37,-0.48],
             [0.78,0.67,0.58,0.65,0.17,0.17,-0.26,2,0.08,-0.37,0.49],
             [0.77,0.90,0.58,0.81,0.20,0.11,0.19,1,0.35,-0.24,0.38],
             [0.50,0.41,0.49,0.55,0.18,0.19,0.10,1,0.16,-0.27,0.41]]
  },
  "moth":{
    "period":1160,"hover":[0.12,0.064],"cast":[920,0.53,0.08],"accent":"pollen","color":"#ffb3e8",
    "parts":[[0.18,0.47,0.46,0.60,0.14,0.17,0.28,2,0.00,0.22,-0.59],
             [0.83,0.47,0.54,0.60,0.14,0.17,-0.28,2,0.03,-0.22,0.59],
             [0.23,0.77,0.46,0.64,0.17,0.13,0.18,2,0.10,0.18,-0.43],
             [0.77,0.77,0.54,0.64,0.17,0.13,-0.18,2,0.14,-0.18,0.43],
             [0.52,0.13,0.53,0.37,0.15,0.15,0.13,2,0.26,-0.17,0.26]]
  },
  "jelly":{
    "period":2070,"hover":[0.087,0.046],"cast":[1100,0.59,0.07],"accent":"stars","color":"#e2c3ff",
    "parts":[[0.24,0.76,0.31,0.57,0.15,0.15,0.27,1,0.00,-0.33,0.47],
             [0.46,0.88,0.47,0.60,0.14,0.16,0.21,1,0.17,-0.24,0.36],
             [0.70,0.77,0.62,0.59,0.17,0.16,-0.27,1,0.30,0.32,-0.49],
             [0.49,0.17,0.51,0.28,0.25,0.085,0.19,1,0.20,-0.28,0.27]]
  },
  "whale":{
    "period":1760,"hover":[0.095,0.042],"cast":[1130,0.58,0.08],"accent":"tide","color":"#8df7ff",
    "parts":[[0.78,0.48,0.66,0.63,0.20,0.24,0.29,1,0.17,0.35,-0.56],
             [0.61,0.88,0.53,0.66,0.15,0.13,-0.20,1,0.36,-0.29,0.49],
             [0.16,0.81,0.34,0.62,0.14,0.14,0.13,1,0.44,0.22,-0.31],
             [0.41,0.15,0.43,0.30,0.15,0.14,0.16,1,0.11,-0.29,0.56]]
  },
  "catdrone":{
    "period":1130,"hover":[0.082,0.024],"cast":[930,0.53,0.07],"accent":"laser","color":"#6ef8ff",
    "parts":[[0.17,0.28,0.31,0.38,0.17,0.16,0.22,3,0.04,0.35,-0.53],
             [0.84,0.27,0.68,0.38,0.17,0.16,-0.23,3,0.14,-0.34,0.51],
             [0.81,0.71,0.70,0.64,0.19,0.18,0.17,2,0.36,-0.27,0.39]]
  },
  "shadowfox":{
    "period":2340,"hover":[0,0],"cast":[970,0.55,0],"accent":"curse","color":"#dc89ff",
    "parts":[[0.78,0.67,0.61,0.76,0.21,0.21,0.29,1,0.24,0.29,-0.62],
             [0.26,0.21,0.40,0.41,0.12,0.18,0.17,2,0.11,0.28,-0.24],
             [0.67,0.21,0.55,0.42,0.13,0.17,-0.15,2,0.39,-0.27,0.27],
             [0.37,0.85,0.41,0.67,0.12,0.11,0.12,1,0.09,0.16,-0.20]]
  },
  "scorp":{
    "period":1580,"hover":[0,0],"cast":[1000,0.58,0],"accent":"venom","color":"#ff71b7",
    "parts":[[0.57,0.24,0.72,0.53,0.22,0.22,0.20,1,0.28,0.38,-0.67],
             [0.18,0.80,0.38,0.62,0.16,0.14,0.17,2,0.03,-0.24,0.47],
             [0.79,0.80,0.58,0.62,0.16,0.14,-0.17,2,0.12,0.24,-0.47]]
  },
  "golem":{
    "period":2520,"hover":[0,0],"cast":[1270,0.68,0],"accent":"stone","color":"#d5ec9a",
    "parts":[[0.49,0.16,0.50,0.30,0.28,0.12,0.18,1,0.29,-0.22,0.37],
             [0.19,0.68,0.37,0.47,0.16,0.17,0.14,1,0.16,-0.60,0.47],
             [0.81,0.68,0.66,0.47,0.16,0.17,-0.14,1,0.33,0.60,-0.47]]
  },
  "slimeking":{
    "period":1960,"hover":[0,0],"cast":[1050,0.59,0],"accent":"shield","color":"#a4ffec",
    "parts":[[0.50,0.20,0.53,0.39,0.18,0.16,0.15,1,0.19,-0.30,0.21],
             [0.22,0.69,0.44,0.61,0.18,0.18,0.14,1,0.32,-0.19,0.38],
             [0.76,0.68,0.56,0.60,0.18,0.18,-0.14,1,0.00,0.19,-0.38]]
  }
};
const CompanionMotion = (() => {
  const tau=2*Math.PI;
  const clamp=n=>Math.max(0,Math.min(1,n));
  const ease=n=>{n=clamp(n);return n*n*(3-2*n)};
  const data=Object.fromEntries(Object.entries(COMPANION_MOTION_DATA).map(([id,d])=>{
    const [duration,release,rise]=d.cast;
    return [id,{period:d.period,hover:d.hover,duration,release,rise,accent:d.accent,color:d.color}];
  }));
  function height(motion,time,progress){
    const [base,span]=motion.hover;
    if(progress===null)return base+span*(1-Math.cos(time/motion.period*tau))/2;
    const release=motion.release;
    const lift=ease(progress/release)*(1-ease((progress-release)/(1-release)));
    return base+motion.rise*lift;
  }
  function effect(g,event,p,quality){
    const {x,y,h,color,accent}=event;
    const alpha=(1-p)**1.5;
    if(alpha<=0)return;
    const size=h*(.21+.27*p);
    const count=quality===0?7:4;
    g.save();g.translate(x,y);g.globalAlpha*=alpha*.9;
    g.strokeStyle=color;g.fillStyle=color;g.lineWidth=Math.max(1,h*.023);
    if(accent==='shield'||accent==='tide'||accent==='stone'){
      g.beginPath();
      if(accent==='shield'){
        for(let i=0;i<=6;i++){
          const angle=(i/6)*tau-Math.PI/2;
          const px=Math.cos(angle)*size,py=Math.sin(angle)*size*1.04;
          if(!i)g.moveTo(px,py);else g.lineTo(px,py);
        }
      }else{
        g.ellipse(0,h*(accent==='stone'?.3:.14),size,size*.40,0,0,tau);
      }
      g.stroke();
    }
    for(let i=0;i<count;i++){
      const a=tau*i/count+(accent==='curse'?p*.9:0);
      const spark=size*(.89+.12*(i%2));
      const px=Math.cos(a)*spark;
      const py=Math.sin(a)*spark*.68-h*(accent==='ember'||accent==='pollen'?p*.33:0);
      const r=h*.034*(1-p*.5);
      if(accent==='stars'||accent==='mercury'||accent==='venom'){
        g.beginPath();g.moveTo(px-r*1.5,py);g.lineTo(px,py-r*2);
        g.lineTo(px+r*1.5,py);g.lineTo(px,py+r*2);g.closePath();g.fill();
      }else{
        g.beginPath();g.arc(px,py,r,0,tau);g.fill();
      }
    }
    g.restore();
  }
  return {get:id=>data[id],height,effect};
})();
