function settingsMotionOff(){
  return Boolean(S?.reduceMotion)||matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function riftService(title,kind){
  const root=el(`<section class="gacha rift-service ${kind}" role="dialog" aria-modal="true" aria-label="${title}">
    <header class="rift-service-top"><button class="btn gray back" type="button">‹</button><h1>${title}</h1></header>
    <div class="rift-service-content"></div><footer class="rift-service-foot" hidden></footer></section>`);
  const opener=document.activeElement;
  const close=()=>{root.remove();if(opener?.isConnected)opener.focus({preventScroll:true})};
  $('#app').appendChild(root);
  $('.back',root).onclick=close;
  $('.back',root).setAttribute('aria-label','Назад');
  root.addEventListener('keydown',event=>{if(event.key==='Escape'){event.stopPropagation();close()}});
  $('.back',root).focus({preventScroll:true});
  return {root,body:$('.rift-service-content',root),foot:$('.rift-service-foot',root),close};
}

function openRiftSettings(){
  const {body}=riftService('Настройки','rift-settings');
  body.innerHTML=`<section class="service-card"><h2>${ICON.svg('sound','ri')} Звук</h2>
    <label class="setting-row">Громкость эффектов <output for="rift-volume"></output></label>
    <input id="rift-volume" aria-label="Громкость эффектов" type="range" min="0" max="100" value="${S.fxVolume??65}">
    <label class="setting-row">Выключить звук <input type="checkbox" data-setting="muted" ${S.muted?'checked':''}></label></section>
    <section class="service-card"><h2>${ICON.svg('bolt','ri')} Анимация и бой</h2>
    <label class="setting-row">Меньше движения <input type="checkbox" data-setting="reduceMotion" ${S.reduceMotion?'checked':''}></label>
    <label class="setting-row">Пропускать призыв <input type="checkbox" data-setting="skipPullMotion" ${S.skipPullMotion?'checked':''}></label>
    <label class="setting-row">Эффекты боя <select data-option="fxMode">${['Все','Меньше эффектов','Без частиц'].map((v,i)=>`<option value="${i}" ${(S.fxMode??(+!!S.lightFx))===i?'selected':''}>${v}</option>`).join('')}</select></label>
    <label class="setting-row">Скорость боя <select data-option="speed">${[1,2,3].map(i=>`<option value="${i}" ${S.speed===i?'selected':''}>×${i}</option>`).join('')}</select></label></section>
    <section class="service-card"><h2>${ICON.svg('gift','ri')} Промокод</h2>
      <form class="rift-code"><input name="code" aria-label="Промокод" maxlength="24" placeholder="Код награды" autocomplete="off" required>
      <button class="btn gold" type="submit">Активировать</button></form><p class="setting-feedback" role="status"></p>
      <button class="btn sm gray account-promo-mail" type="button" hidden>Открыть награды аккаунта</button></section>`;
  const volume=$('#rift-volume',body),output=$('output',body);
  output.textContent=volume.value+'%';
  volume.oninput=()=>output.textContent=volume.value+'%';
  volume.onchange=()=>{S.fxVolume=+volume.value;save();SFX.click()};
  body.querySelectorAll('[data-setting]').forEach(input=>input.onchange=()=>{
    S[input.dataset.setting]=input.checked;
    document.documentElement.classList.toggle('rift-reduced-motion',Boolean(S.reduceMotion));
    save();
  });
  body.querySelectorAll('[data-option]').forEach(select=>select.onchange=()=>{S[select.dataset.option]=+select.value;save()});
  $('.account-promo-mail',body).onclick=openAccountMail;
  $('.rift-code',body).onsubmit=async event=>{
    event.preventDefault();
    const form=event.currentTarget;
    const button=$('button',form);
    if(button.disabled)return;
    const code=new FormData(form).get('code').trim().toUpperCase();
    const status=$('.setting-feedback',body);
    if(code!=='ALOE-KRYLO'){
      if(!/^[A-Z0-9][A-Z0-9-]{3,23}$/.test(code)){status.textContent='Проверьте код. Допустимы латинские буквы, цифры и дефис.';return}
      button.disabled=true;
      status.textContent='Проверяем код…';
      try{
        await NeonAccounts.redeemPromo(code);
        form.reset();
        status.textContent='Промокод активирован. Награда ждёт в почте.';
        $('.account-promo-mail',body).hidden=false;
      }catch(error){status.textContent=error.message}
      finally{button.disabled=false}
      return;
    }
    if(!HeroEconomy.active()){status.textContent='Код недействителен или срок закончился.';return}
    if(S.redeemedRiftWing){status.textContent='Награда за этот код уже получена.';return}
    S.redeemedRiftWing=true;
    status.textContent='Код активирован.';
    showRewards(grant({tickets:3,gems:90}),'Награда по коду');renderTop();
  };
}

function riftMailItems(){
  return [
    {id:'welcome',title:'Сигнал от Курьерской станции',from:'Диспетчер Разлома',
      text:'Станция открыла новый архив. Альбом героев, ежедневные задачи и быстрые рейды теперь доступны из города.',
      reward:{gold:18000,exp:13000}},
    {id:'scarlet',title:'Собор алых крыльев',from:'Храм призыва',
      text:'Лимитированный баннер Вейры Терновой открыт до 29 декабря по UTC. Код события ALOE-KRYLO можно активировать в настройках.',
      reward:{tickets:3}},
  ].filter(mail=>mail.id!=='scarlet'||HeroEconomy.active()||S.riftMail?.scarlet);
}

function riftMailStatus(id){
  return S.riftMail?.[id]||{};
}
function riftMailCount(){
  return riftMailItems().filter(mail=>!riftMailStatus(mail.id).claimed&&!riftMailStatus(mail.id).archived).length;
}
function openRiftMail(){
  const {body,foot}=riftService('Почта','rift-mail');
  let selected=null,archive=false;
  const state=id=>((S.riftMail||={})[id]||={});
  function claim(messages){
    const pending=messages.filter(mail=>!riftMailStatus(mail.id).claimed);
    if(!pending.length)return;
    for(const mail of pending)Object.assign(state(mail.id),{claimed:true,read:true});
    showRewards(grantBatch(pending.map(mail=>mail.reward)),'Вложения получены');
    renderTop();render();
  }
  function render(){
    const messages=riftMailItems().filter(mail=>Boolean(riftMailStatus(mail.id).archived)===archive);
    const active=messages.find(mail=>mail.id===selected);
    if(active){
      const status=riftMailStatus(active.id);
      body.innerHTML=`<button class="btn sm gray mail-list">‹ К письмам</button>
        <article class="service-card mail-letter"><img class="mail-letter-seal" src="art/icons/side_mail.png" alt=""><small>${active.from}</small><h2>${active.title}</h2><p>${active.text}</p>
        <div class="service-inset">${rwIcons(active.reward)}</div></article>`;
      foot.hidden=false;
      foot.innerHTML=status.claimed?`<button class="btn gray mail-archive">${archive?'Вернуть во входящие':'В архив'}</button>`:
        '<button class="btn gold mail-claim">Забрать вложения</button>';
      $('.mail-list',body).onclick=()=>{selected=null;render()};
      const button=$('button',foot);
      button.onclick=()=>{if(!status.claimed){claim([active]);return}state(active.id).archived=!archive;selected=null;save();render()};
      return;
    }
    body.innerHTML=`<nav class="service-tabs" aria-label="Папки почты"><button data-inbox aria-pressed="${!archive}">Входящие <b>${riftMailCount()}</b></button>
      <button data-archive aria-pressed="${archive}">Архив</button><button data-account-mail>От администрации</button></nav>
      ${messages.map(mail=>`<button class="mail-message service-card" data-mail="${mail.id}">
        <i class="mail-art"><img src="art/icons/${riftMailStatus(mail.id).claimed?'side_mail.png':'gift_box.png'}" alt=""></i><span><b>${mail.title}</b><small>${mail.from}</small><span class="mail-reward-mini">${rwIcons(mail.reward)}</span></span>
        <span class="mail-state">${riftMailStatus(mail.id).claimed?'Получено':'Есть награда'}</span></button>`).join('')||'<p class="service-empty">Писем пока нет</p>'}`;
    const pending=messages.filter(mail=>!riftMailStatus(mail.id).claimed);
    foot.hidden=archive;
    foot.innerHTML=claimDock(pending.length);
    $('.claim-all',foot).onclick=()=>claim(pending);
    $('[data-inbox]',body).onclick=()=>{archive=false;render()};
    $('[data-archive]',body).onclick=()=>{archive=true;render()};
    $('[data-account-mail]',body).onclick=openAccountMail;
    body.querySelectorAll('[data-mail]').forEach(button=>button.onclick=()=>{selected=button.dataset.mail;state(selected).read=true;save();render()});
  }
  render();
}

function openAccountMail(){
  const {root,body,foot}=riftService('Награды аккаунта','rift-mail account-mail');
  if(NeonAccounts.active?.kind!=='cloud'||!NeonAccounts.active.nickname){
    body.innerHTML='<div class="service-card"><h2>Нужен облачный аккаунт</h2><p>Войдите через Google или Apple, чтобы получать награды и использовать промокоды.</p></div>';
    return;
  }
  const date=new Intl.DateTimeFormat('ru-RU',{dateStyle:'medium',timeStyle:'short'});
  body.innerHTML='<div class="account-mail-head"><p class="setting-feedback" role="status"></p><button type="button" class="btn gray sm">Обновить</button></div><div class="account-mail-list"></div>';
  const refresh=$('.account-mail-head button',body),status=$('[role=status]',body),list=$('.account-mail-list',body);
  let messages=[],busy=false,loaded=false;

  function render(){
    list.innerHTML=messages.map((mail,index)=>`<article class="service-card account-mail-card">
      <small>${date.format(new Date(mail.created_at))} · ${mail.claimed_at?'Получено':'Есть награда'}</small>
      <h2>${safeText(mail.message)}</h2><div class="service-inset">${rwIcons(mail.items)}</div>
      ${mail.claimed_at?'':`<button class="btn gold sm" type="button" data-reward-letter="${index}">Забрать</button>`}
      </article>`).join('')||(loaded?'<p class="service-empty">Писем пока нет</p>':'');
    const pending=messages.filter(mail=>!mail.claimed_at);
    foot.hidden=!pending.length;
    foot.innerHTML=claimDock(pending.length);
    $('.claim-all',foot).onclick=()=>claim(pending);
    list.querySelectorAll('[data-reward-letter]').forEach(button=>{
      button.onclick=()=>claim([messages[Number(button.dataset.rewardLetter)]]);
    });
  }

  function setBusy(value){
    busy=value;
    refresh.disabled=value;
    list.querySelectorAll('button').forEach(button=>button.disabled=value);
    const all=$('.claim-all',foot);
    if(all)all.disabled=value;
  }

  async function load(){
    if(busy)return;
    setBusy(true);
    status.textContent='Загружаем награды…';
    try{
      messages=await NeonAccounts.rewardInbox();
      loaded=true;
      status.textContent='';
      if(root.isConnected)render();
    }catch(error){status.textContent=error.message}
    finally{setBusy(false)}
  }

  async function claim(pending){
    if(busy||!pending.length)return;
    setBusy(true);
    status.textContent='Зачисляем награду…';
    let reload=false;
    try{
      const lines=await NeonAccounts.claimRewards(pending.map(mail=>mail.id),()=>JSON.stringify(S),credits=>grant(credits));
      for(const mail of pending)mail.claimed_at=new Date().toISOString();
      status.textContent='Награда зачислена.';
      renderTop();
      if(root.isConnected){render();showRewards(lines,'Награда получена')}
    }catch(error){
      status.textContent=error.message;
      reload=error.reason==='MAIL_ALREADY_CLAIMED';
    }finally{
      setBusy(false);
      if(reload&&root.isConnected)void load();
    }
  }

  refresh.onclick=load;
  void load();
}

function riftRelayOffers(){
  ensureDaily();
  const redeemed=S.daily.paidRelays||[];
  return [
    {id:'free',name:'Дежурный рейд',minutes:120,cost:0,ready:S.daily.raids>0},
    {id:'night',name:'Ночной рейд',minutes:180,cost:35,ready:!redeemed.includes('night')},
    {id:'deep',name:'Дальний рейд',minutes:300,cost:65,ready:!redeemed.includes('deep')},
  ];
}
function riftRelayReward(minutes){
  const rates=afkRates();
  return {gold:Math.round(rates.gold*minutes),exp:Math.round(rates.exp*minutes)};
}
function claimRiftRelay(id){
  const offer=riftRelayOffers().find(item=>item.id===id);
  if(!offer?.ready||S.gems<offer.cost)return [];
  if(offer.cost){
    S.gems-=offer.cost;
    (S.daily.paidRelays||=[]).push(id);
  }else S.daily.raids--;
  const reward=grant(riftRelayReward(offer.minutes));
  quest('afk');
  return reward;
}
function openRiftRelays(){
  const {body}=riftService('Быстрые рейды','rift-relays');
  function render(){
    body.innerHTML=`<div class="service-banner relay-banner"><div><h2>Дозор Разлома</h2><p>Награда за часы работы лагеря сразу</p></div></div>
    <div class="service-balance">${RES.gems.i} ${fmt(S.gems)} <small>Попытки обновляются каждый день</small></div>
    <div class="relay-grid">${riftRelayOffers().map(offer=>`<section class="service-card relay-card">
      <span class="relay-icon">${ICON.svg(offer.cost?'crystal':'gift')}</span><h2>${offer.name}</h2>
      <strong>${offer.minutes/60} ч</strong><div>${rwIcons(riftRelayReward(offer.minutes))}</div>
      <button class="btn ${offer.cost?'cyan':'gold'}" data-relay="${offer.id}" ${offer.ready&&S.gems>=offer.cost?'':'disabled'}>
      ${!offer.ready?'Получено':offer.cost?RES.gems.i+offer.cost:'Бесплатно'}</button></section>`).join('')}</div>`;
    body.querySelectorAll('[data-relay]').forEach(button=>button.onclick=()=>{
      const offer=riftRelayOffers().find(item=>item.id===button.dataset.relay);
      const finish=()=>{
        const reward=claimRiftRelay(offer.id);
        if(reward.length)showRewards(reward,offer.name);
        renderTop();render();
      };
      if(offer.cost)modal(offer.name,`<p>Потратить ${RES.gems.i} ${offer.cost}?</p><div class="service-inset">${rwIcons(riftRelayReward(offer.minutes))}</div>`,
        [{t:'Отмена',c:'gray'},{t:'Провести рейд',c:'gold',fn:finish}]);
      else finish();
    });
  }
  render();
}

function riftAchievements(){
  return [
    ['recruits','Собрание отряда',Object.keys(S.heroes).length,8,{tickets:4,exp:18000},()=>go('heroes')],
    ['battle','Страж городских ворот',S.stage-1,10,{gems:120,riftKeys:2},()=>go('battle')],
    ['rift','Первопроходец',S.riftBest||0,5,{awk:12,riftKeys:2},openRift],
    ['wins','Ветеран арены',S.arena.wins||0,5,{gold:35000,riftKeys:2},openArena],
    ['veira','Алые крылья',Number(Boolean(S.heroes.veira)),1,{gems:100,riftKeys:3},()=>openSummon('lim')],
  ];
}
function openRiftAchievements(){
  const {body,foot}=riftService('Достижения','rift-achievements');
  const render=()=>{
    const got=S.riftAchievementClaims||[];
    const entries=riftAchievements();
    const pending=entries.filter(([id,,value,need])=>value>=need&&!got.includes(id));
    body.innerHTML=entries.map(([id,name,value,need,reward])=>`<section class="service-card achievement-row">
      <div class="row"><h2 class="sp">${name}</h2><b>${Math.min(value,need)} / ${need}</b></div>
      <progress value="${Math.min(value,need)}" max="${need}" aria-label="${name}"></progress>
      <div class="row"><div class="sp">${rwIcons(reward)}</div>${got.includes(id)?'<span class="mut">Получено</span>':
      value>=need?'<span class="achievement-ready">Готово</span>':`<button class="btn sm gray" data-progress="${id}">Перейти</button>`}</div></section>`).join('');
    foot.hidden=false;foot.innerHTML=claimDock(pending.length);
    $('.claim-all',foot).onclick=()=>{
      if(!pending.length)return;
      S.riftAchievementClaims=[...got,...pending.map(([id])=>id)];
      showRewards(grantBatch(pending.map(([, , , ,reward])=>reward)),'Достижения выполнены');renderTop();render();
    };
    body.querySelectorAll('[data-progress]').forEach(button=>button.onclick=()=>{
      body.closest('.rift-service').remove();entries.find(([id])=>id===button.dataset.progress)[5]();
    });
  };
  render();
}

const riftCaches=[
  {chance:37,reward:{gold:24000}},
  {chance:28,reward:{exp:16000}},
  {chance:18,reward:{cores:2}},
  {chance:10,reward:{tickets:2}},
  {chance:5,reward:{awk:8}},
  {chance:2,reward:{gems:130}},
];
function openRiftCache(){
  const {root,body,foot}=riftService('Тайник Разлома','rift-cache');
  let opening=0;
  function render(){
    ensureDaily();
    const free=!S.daily.cacheFree,keys=S.riftKeys||0;
    body.innerHTML=`<div class="cache-stage"><div class="cache-aura"></div><div class="cache-box">${ICON.svg('gift')}</div>
      <h2>Тайник «Блик»</h2><p>Ключи из достижений и ежедневных сундуков</p></div><div class="service-balance">${RES.riftKeys.i} ${keys} <small>Одно открытие бесплатно в день</small></div>
      <section class="service-card"><h2>Что внутри</h2><div class="cache-prizes">${riftCaches.map(({chance,reward})=>`<span>${rwIcons(reward)} <b>${chance}%</b></span>`).join('')}</div></section>`;
    foot.hidden=false;
    foot.innerHTML=`<div class="row"><button data-draw="1" class="btn gold sp" ${!free&&keys<1?'disabled':''}>${free?'Бесплатно':'Открыть ×1 · 1 ключ'}</button>
      <button data-draw="10" class="btn gray sp" ${keys<10?'disabled':''}>×10 · 10 ключей</button></div>`;
    foot.querySelectorAll('[data-draw]').forEach(button=>button.onclick=()=>draw(+button.dataset.draw));
  }
  function draw(amount){
    if(opening)return;
    ensureDaily();
    const free=amount===1&&!S.daily.cacheFree;
    if(!free&&(S.riftKeys||0)<amount)return;
    if(free)S.daily.cacheFree=true;
    else S.riftKeys-=amount;
    const rolls=Array.from({length:amount},()=>{
      let dice=Math.random()*100;
      return riftCaches.find(item=>(dice-=item.chance)<0).reward;
    });
    const rewards=grantBatch(rolls);
    const reveal=()=>{opening=0;if(root.isConnected){showRewards(rewards,'Тайник открыт');render()}renderTop()};
    if(settingsMotionOff()){reveal();return}
    root.dataset.opening='true';
    foot.querySelectorAll('[data-draw]').forEach(button=>button.disabled=true);
    opening=setTimeout(()=>{delete root.dataset.opening;reveal()},540);
  }
  render();
}

function openRiftEvents(){
  const {body,close}=riftService('События','rift-events');
  const entries=[
    ...(HeroEconomy.active()?[{name:'Собор алых крыльев',text:`Лимитированный призыв · ${HeroEconomy.limitedDays()} дн.`,art:'art/big/veira.webp',run:()=>{S.limitedWish='veira';save();openSummon('lim')},feature:true}]:[]),
    ...(EclipseEvent.isOpen()||S.eclipse?.pulls?[{name:'Небесное затмение',text:'Сёстры затмения, Люнель и Хрона',art:'art/big/aurielle.webp',run:EclipseEvent.open,feature:true}]:[]),
    {name:'Награды за вход',text:S.login.pending?'Сегодня доступна награда':'Календарь входа',art:'art/bg_city.webp',run:openLogin},
    {name:'Календарь призыва',text:`${CALENDAR_TOTAL} билетов за прохождение календаря`,art:'art/bg_summon.webp',run:openSummonCalendar},
    {name:'Тайник Разлома',text:S.daily.cacheFree?'Открытия за ключи':'Бесплатное открытие готово',art:'art/bg_rift_battle.webp',run:openRiftCache},
    {name:'Быстрые рейды',text:S.daily.raids>0?'Доступен бесплатный рейд':'Золото и опыт лагеря',art:'art/bg_camp.webp',run:openRiftRelays},
    {name:'Почта',text:`${riftMailCount()} доступных вложений`,art:'art/bg_courier.webp',run:openRiftMail},
    {name:'Ежедневные цели',text:questReady()?'Доступны награды':'Задания и активность',art:'art/bg_ch_lab.webp',run:openQuests},
    {name:'Пропуск',text:passReady()?'Доступны награды':'Награды за активность',art:'art/bg_ch_metro.webp',run:()=>{shopTab='pass';go('shop')}},
    {name:'Маршруты наград',text:'Кампания, Арена и Разлом',art:'art/bg_ch_docks.webp',run:openRiftTracks},
    {name:'Достижения',text:'Награды за прогресс',art:'art/bg_arena.webp',run:openRiftAchievements},
    {name:'Курьерские задания',text:'Поручения для отряда',art:'art/bg_courier.webp',run:openCourier},
    {name:'Кузница',text:'Чипы, импланты и осколки',art:'art/bg_shardforge.webp',run:openForge},
    {name:'Ассистент',text:'Собрать ежедневные награды',art:'art/bg_camp.webp',run:openAssistant},
    {name:'Чат',text:'Город и клан',art:'art/bg_guild.webp',run:openRiftChat},
    {name:'Новые режимы',text:'Открытия кампании',art:'art/bg_dungeons.webp',run:openFeatures},
  ];
  const previews={
    'Собор алых крыльев':['Лимитированный герой','hero_choice.png','Призывайте в лимитированном баннере'],
    'Небесное затмение':['Герои события','hero_choice.png','Откройте зал события и выполняйте условия'],
    'Награды за вход':['Билеты, алмазы, ресурсы','res_ticket.png','Заходите ежедневно и забирайте награду'],
    'Календарь призыва':[CALENDAR_TOTAL+' билетов','res_ticket_premium.png','Выполняйте условия календаря'],
    'Тайник Разлома':['Случайные награды','gift_box.png','Открывайте тайник бесплатно или за ключи'],
    'Быстрые рейды':['Золото и опыт','res_credits_big.png','Используйте бесплатный или платный рейд'],
    'Почта':['Вложения','gift_box.png','Откройте письмо и заберите вложение'],
    'Ежедневные цели':['Алмазы, билеты, ядра','res_gems.png','Выполняйте задания и собирайте сундуки'],
    'Пропуск':['Награды уровней','gift_box.png','Получайте опыт за ежедневные задания'],
    'Маршруты наград':['Награды прогресса','gift_box.png','Проходите кампанию, арену и Разлом'],
    'Достижения':['Награды достижений','gift_box.png','Выполняйте условия достижений'],
    'Курьерские задания':['Награды поручений','gift_box.png','Отправляйте отряд на поручения'],
    'Кузница':['Чипы, импланты, осколки','res_forge.png','Создавайте предметы из материалов'],
    'Ассистент':['Доступные ежедневные награды','gift_box.png','Соберите готовые награды']
  };
  body.innerHTML=entries.map(({name,text,art,feature},i)=>{const p=previews[name];return `<button type="button" class="event-entry ${feature?'featured':''}" data-event="${i}">
    <img src="${art}" alt="" loading="lazy"><span><b>${name}</b><small>${text}</small>${p?`<span class="event-reward-preview" style="display:flex;align-items:center;gap:5px;margin-top:5px;color:#ffe0a4;font-size:11px"><img src="art/icons/${p[1]}" alt="" style="width:25px;height:25px;object-fit:contain;position:static;flex:none">${p[0]}</span><small style="display:block;margin-top:3px;color:#e1cce8">Как получить: ${p[2]}</small>`:''}</span><i aria-hidden="true">›</i></button>`}).join('');
  body.querySelectorAll('[data-event]').forEach(button=>button.onclick=()=>{close();entries[+button.dataset.event].run()});
}

function riftTitles(){
  return [
    {id:'founder',name:'Страж ворот',ready:S.stage>10},
    {id:'cartographer',name:'Картограф Разлома',ready:(S.riftBest||0)>=5},
    {id:'veteran',name:'Ветеран арены',ready:(S.arena.wins||0)>=5},
    {id:'roses',name:'Хранитель алых крыльев',ready:Boolean(S.heroes.veira)},
  ];
}

function openRiftChat(){
  const {root,body,foot,close}=riftService('Чат','rift-chat');
  if(NeonAccounts.active?.kind!=='cloud'){
    body.innerHTML=`<section class="service-card"><h2>Облачный аккаунт</h2><p>${NeonAccounts.configured?
      'Войдите через Google или Apple для доступа к общему и клановому чату.':
      'Чат откроется после подключения облачных аккаунтов в этой сборке.'}</p>
      ${NeonAccounts.configured?'<button class="btn gold chat-login">Войти</button>':''}</section>`;
    const login=$('.chat-login',body);
    if(login)login.onclick=()=>{close();openIdentity(null,{dismissible:true})};
    return;
  }
  let channel='world',readVersion=0,sendInProgress=false;
  body.innerHTML=`<nav class="service-tabs"><button data-channel="world" aria-pressed="true">Город</button><button data-channel="clan" aria-pressed="false">Клан</button></nav>
    <div class="chat-feed" role="log" aria-label="Сообщения"></div><p class="chat-status" role="status"></p>`;
  foot.hidden=false;
  foot.innerHTML=`<form class="chat-form"><input name="message" aria-label="Сообщение" placeholder="Сообщение…" maxlength="280" required>
    <button class="btn gold" type="submit">Отправить</button></form>`;
  const feed=$('.chat-feed',body),status=$('.chat-status',body),form=$('form',foot);
  async function read(){
    const version=++readVersion;
    try{
      const rows=await NeonAccounts.readChat(channel);
      if(!root.isConnected||version!==readVersion)return;
      status.textContent='';
      const newest=rows[0]?.id??'empty';
      if(feed.dataset.last===String(newest))return;
      feed.dataset.last=newest;
      const atEnd=feed.scrollHeight-feed.scrollTop-feed.clientHeight<120;
      feed.innerHTML=rows.slice().reverse().map(message=>`<article class="chat-message ${message.own?'own':''}"><header>
        <button type="button" class="chat-author" data-public-name="${safeText(message.author)}">${safeText(message.author)}</button><time>${new Date(message.sent_at).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})}</time></header>
        <p>${safeText(message.body)}</p></article>`).join('')||'<p class="service-empty">Пока тихо. Начните разговор.</p>';
      feed.querySelectorAll('[data-public-name]').forEach(btn=>btn.onclick=()=>openPublicPlayer(btn.dataset.publicName));
      if(atEnd)feed.scrollTop=feed.scrollHeight;
    }catch(error){
      if(root.isConnected&&version===readVersion)status.textContent=error.message;
    }
  }
  body.querySelectorAll('[data-channel]').forEach(button=>button.onclick=()=>{
    if(channel===button.dataset.channel)return;
    channel=button.dataset.channel;feed.innerHTML='';delete feed.dataset.last;
    body.querySelectorAll('[data-channel]').forEach(tab=>tab.setAttribute('aria-pressed',tab===button));
    read();
  });
  form.onsubmit=async event=>{
    event.preventDefault();
    if(sendInProgress)return;
    const input=$('input',form),button=$('button',form),text=input.value.trim();
    if(!text)return;
    sendInProgress=true;button.disabled=true;
    try{
      await NeonAccounts.sendChat(channel,text);
      input.value='';
      await read();
    }catch(error){status.textContent=error.message}
    finally{sendInProgress=false;button.disabled=false}
  };
  read();
  const poll=setInterval(()=>{if(root.isConnected)read();else clearInterval(poll)},8000);
}

function openHeroGearSlot(id,key,onEquip){
  const slot=GEAR_SLOTS.find(item=>item.k===key);
  const hero=S.heroes[id];
  if(!slot||!hero)return;
  const equipped=hero.gear?.[key];
  const options=Array.from({length:GEAR_TIERS.length},(_,tier)=>tier).reverse()
    .filter(tier=>S.bag[key+tier]>0||tier===equipped);
  const detail=options.map(tier=>`<div class="li gear-select"><span>${gearArt(key,tier,HMAP[id].cls,42)}</span>
    <div class="tx"><b>${GEAR_TIERS[tier].n}</b><small>${tier===equipped?'Надето':`В сумке ×${S.bag[key+tier]}`}</small></div>
    <button class="btn sm ${tier===equipped?'gray':'gold'}" data-tier="${tier}">${tier===equipped?'Снять':'Надеть'}</button></div>`).join('');
  const view=modal(slot.n,detail||'<p>В сумке нет подходящего снаряжения.</p>',[{t:'Закрыть',c:'gray'}]);
  view.m.querySelectorAll('[data-tier]').forEach(button=>button.onclick=()=>{
    const tier=+button.dataset.tier,item=key+tier;
    hero.gear||={};
    const old=hero.gear[key];
    if(old===tier){
      S.bag[item]=(S.bag[item]||0)+1;
      delete hero.gear[key];
    }else{
      if(!(S.bag[item]>0))return;
      S.bag[item]--;
      if(old!=null)S.bag[key+old]=(S.bag[key+old]||0)+1;
      hero.gear[key]=tier;
    }
    save();view.close();onEquip();
  });
}

function openRiftTracks(){
  const {body,foot}=riftService('Маршруты наград','rift-tracks');
  let tab='campaign';
  const tracks={
    campaign:{name:'Кампания',progress:()=>S.stage-1,unit:'этапов',length:10,step:5,reward:i=>i%2?{gems:80+i*15}:{tickets:2,exp:12000+i*1500}},
    arena:{name:'Арена',progress:()=>S.arena.wins||0,unit:'побед',length:10,step:3,reward:i=>i%2?{gold:20000+i*4200}:{cores:2,gems:70+i*10}},
    rift:{name:'Разлом',progress:()=>S.riftBest||0,unit:'этажей',length:5,step:2,reward:i=>({awk:4+i*3,riftKeys:1})},
  };
  const render=()=>{
    const track=tracks[tab],progress=track.progress(),claimed=S.riftTrackClaims?.[tab]||[];
    const points=Array.from({length:track.length},(_,i)=>(i+1)*track.step);
    const pending=points.filter(point=>point<=progress&&!claimed.includes(point));
    body.innerHTML=`<nav class="service-tabs tracks-tabs" aria-label="Маршрут">${Object.entries(tracks).map(([key,item])=>`<button data-track="${key}" aria-pressed="${key===tab}">${item.name}</button>`).join('')}</nav>
      <header class="service-card"><h2>${track.name}</h2><p>Прогресс · <b>${progress} ${track.unit}</b></p></header>
      ${points.map((point,i)=>`<section class="service-card track-reward"><div><h2>${point} ${track.unit}</h2>${rwIcons(track.reward(i+1))}</div>
        ${claimed.includes(point)?'<small>Получено</small>':point<=progress?`<button class="btn gold sm" data-track-reward="${point}">Забрать</button>`:'<small>Закрыто</small>'}</section>`).join('')}`;
    foot.hidden=false;
    foot.innerHTML=claimDock(pending.length);
    const collect=selected=>{
      const record=(S.riftTrackClaims||={});
      const current=(record[tab]||=[]);
      const eligible=selected.filter(point=>points.includes(point)&&point<=track.progress()&&!current.includes(point));
      if(!eligible.length)return;
      current.push(...eligible);
      showRewards(grantBatch(eligible.map(point=>track.reward(point/track.step))),'Награды маршрута');
      renderTop();render();
    };
    $('.claim-all',foot).onclick=()=>collect(pending);
    body.querySelectorAll('[data-track-reward]').forEach(button=>button.onclick=()=>collect([+button.dataset.trackReward]));
    body.querySelectorAll('[data-track]').forEach(button=>button.onclick=()=>{tab=button.dataset.track;body.scrollTop=0;render()});
  };
  render();
}
