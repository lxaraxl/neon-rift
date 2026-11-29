const EclipseEvent = (() => {
  const milestones = [
    [5,{gems:150}], [15,{tickets:2}], [30,{awk:12}], [50,{riftKeys:5}], [80,{tickets:8,gems:300}],
  ];
  const offers = [
    {id:'cache',name:'Ключи Разлома',cost:6,limit:3,reward:{riftKeys:2}},
    {id:'spark',name:'Ядра пробуждения',cost:10,limit:3,reward:{awk:10}},
    {id:'ticket',name:'Билеты призыва',cost:18,limit:2,reward:{tickets:3}},
  ];
  const isOpen=()=>HeroEconomy.events.some(event=>event.hero==='aurielle'&&HeroEconomy.isOpen(event));
  function progress(){
    return S.eclipse??={pulls:0,shards:0,claimed:[],exchanged:{}};
  }
  function record(hero,count){
    if(hero==='veira'||!isOpen())return;
    const state=progress();
    state.pulls+=count;
    state.shards+=count;
  }

  function open(){
    const {body,foot,close}=riftService('Небесное затмение','eclipse-hall');
    const state=progress();
    let tab='path';
    const pending=()=>milestones.filter(([threshold])=>threshold<=state.pulls&&!state.claimed.includes(threshold));
    const art='art/big/aurielle.webp';

    function claim(){
      const ready=pending();
      if(!ready.length)return;
      for(const [threshold] of ready)state.claimed.push(threshold);
      const lines=grantBatch(ready.map(([,reward])=>reward));
      renderTop();render();
      showRewards(lines,'Награды затмения');
    }

    function exchange(offer){
      const used=state.exchanged[offer.id]||0;
      if(!isOpen()||used>=offer.limit||state.shards<offer.cost)return;
      state.shards-=offer.cost;
      state.exchanged[offer.id]=used+1;
      const lines=grant(offer.reward);
      renderTop();render();showRewards(lines,'Обмен завершён');
    }

    function render(){
      const ready=pending(),next=milestones.find(([threshold])=>threshold>state.pulls)?.[0]||80;
      const reached=state.pulls>=80;
      body.innerHTML=`<div class="limited-banner eclipse-hall-banner"><img src="${art}" alt=""><div class="limited-copy">
        <span class="limited-name">✦ Событие</span><strong>Небесное затмение</strong>
        <small>Осколки затмения <b>${state.shards}</b></small></div></div>
        <nav class="service-tabs" aria-label="Разделы события"><button data-tab="path" aria-pressed="${tab==='path'}">Путь призыва</button>
        <button data-tab="exchange" aria-pressed="${tab==='exchange'}">Обмен</button></nav>
        ${tab==='path'?`<div class="service-card eclipse-progress"><h2>${reached?'Все рубежи открыты':'Следующий рубеж'} <span>${Math.min(state.pulls,next)} / ${next}</span></h2>
          <progress value="${Math.min(state.pulls,next)}" max="${next}"></progress><p>Каждая попытка на баннере затмения продвигает путь и даёт 1 осколок события.</p></div>
        ${milestones.map(([threshold,reward])=>`<article class="service-card eclipse-entry"><div><h2>${threshold} призывов</h2><div>${rwIcons(reward)}</div></div>
          <span class="eclipse-entry-state">${state.claimed.includes(threshold)?'Получено':state.pulls>=threshold?'Доступно':'Закрыто'}</span></article>`).join('')}`:
         `<p class="eclipse-exchange-note">Осколки действуют до завершения события.</p>
         ${offers.map(offer=>{const remaining=offer.limit-(state.exchanged[offer.id]||0);
          return `<article class="service-card eclipse-entry"><div><h2>${offer.name}</h2><div>${rwIcons(offer.reward)}</div><small>Доступно ${remaining} / ${offer.limit}</small></div>
          <button class="btn sm gold" data-exchange="${offer.id}" ${isOpen()&&remaining>0&&state.shards>=offer.cost?'':'disabled'}>✦ ${offer.cost}</button></article>`}).join('')}`}`;
      foot.hidden=false;
      foot.innerHTML=`<div class="eclipse-dock">${tab==='path'?'<button class="btn gold eclipse-claim" '+(ready.length?'':'disabled')+'>Забрать'+(ready.length?' · '+ready.length:'')+'</button>':''}
        <button class="btn cyan eclipse-summon" ${isOpen()?'':'disabled'}>К призыву</button></div>`;
      body.querySelectorAll('[data-tab]').forEach(button=>button.onclick=()=>{tab=button.dataset.tab;render();$('[data-tab="'+tab+'"]',body).focus()});
      body.querySelectorAll('[data-exchange]').forEach(button=>button.onclick=()=>exchange(offers.find(offer=>offer.id===button.dataset.exchange)));
      const claimButton=$('.eclipse-claim',foot);
      if(claimButton)claimButton.onclick=claim;
      $('.eclipse-summon',foot).onclick=()=>{
        const featured=HeroEconomy.featured(S.limitedWish);
        if(featured.hero==='veira')S.limitedWish='aurielle';
        save();close();
        if(!$('.summon-screen'))openSummon('lim');
      };
    }

    render();
  }
  return {open,isOpen,record};
})();
