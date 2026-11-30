const HeroEconomy = (() => {
  const rarityOrder=['LIM','UR','SSR','SR','R'];
  const rates={
    prem:{UR:2,SSR:14,SR:34,R:50},
    lim:{LIM:1,UR:2,SSR:14,SR:33,R:50},
    norm:{SSR:4,SR:30,R:66},
    fr:{SR:25,R:75},
  };
  const legendaryGuarantee=10,mythicGuarantee=60,limitedGuarantee=120;
  const event={hero:'veira',title:'Собор алых крыльев',start:Date.UTC(2026,10,29),end:Date.UTC(2026,11,29)};
  const events=[event,...['aurielle','lunelle','chrono'].map(hero=>({
    hero,title:'Небесное затмение',start:Date.UTC(2026,10,29),end:Date.UTC(2027,0,11),
  }))];
  const isOpen=(entry,now=Date.now())=>now>=entry.start&&now<entry.end;
  const featured=(choice,now=Date.now())=>events.find(entry=>entry.hero===choice&&isOpen(entry,now))
    ||events.find(entry=>isOpen(entry,now))||event;
  const active=(now=Date.now())=>now>=event.start&&now<event.end;
  const limitedDays=(now=Date.now())=>Math.max(0,Math.ceil((event.end-now)/86400000));

  function roll(banner,random,mark={},forceMythic=false){
    if(banner==='lim'&&(mark.limited||0)+1>=limitedGuarantee)return 'LIM';
    if(banner==='prem'&&(forceMythic||(mark.mythic||0)+1>=mythicGuarantee))return 'UR';
    let rarity='R',threshold=0;
    for(const [grade,weight] of Object.entries(rates[banner])){
      threshold+=weight;
      if(random*100<threshold){rarity=grade;break}
    }
    if((banner==='lim'||banner==='prem')&&(mark.legendary||0)+1>=legendaryGuarantee&&rarityOrder.indexOf(rarity)>2){
      return 'SSR';
    }
    return rarity;
  }
  function advance(banner,rarity,mark={}){
    return {
      legendary:rarityOrder.indexOf(rarity)<=2?0:(mark.legendary||0)+1,
      mythic:banner==='prem'?(rarity==='UR'?0:(mark.mythic||0)+1):mark.mythic||0,
      limited:banner==='lim'?(rarity==='LIM'?0:(mark.limited||0)+1):mark.limited||0,
    };
  }
  function levelCost(level){
    const late=1+Math.max(0,level-155)*.005;
    return {gold:Math.round(120*level**1.32*late),exp:Math.round(90*level**1.27*late)};
  }
  return {rates,rarityOrder,event,events,isOpen,featured,active,limitedDays,roll,advance,levelCost,
    legendaryGuarantee,mythicGuarantee,limitedGuarantee};
})();
