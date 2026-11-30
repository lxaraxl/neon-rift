'use strict';

if (allowGameWindow()) {
  const $ = selector => document.querySelector(selector);
  const accounts = NeonAccounts;
  const names = {
    gems:'Алмазы', cores:'Ядра спрайтов', gold:'Золото', exp:'Опыт',
    tickets:'Билеты призыва', awk:'Ядра пробуждения', riftKeys:'Ключи тайника',
  };
  const format = new Intl.NumberFormat('ru-RU');
  const localTime = new Intl.DateTimeFormat('ru-RU',{dateStyle:'medium',timeStyle:'short'});
  const date = value => localTime.format(new Date(value));
  const describe = items => Object.entries(items || {}).map(([key,count])=>`${names[key]} × ${format.format(count)}`).join(' · ');
  const element = (tag,value='',className='') => {
    const node = document.createElement(tag);
    node.className=className;
    node.textContent=value;
    return node;
  };
  const button = (label,action) => {
    const node=element('button',label,'btn quiet');
    node.type='button';
    node.onclick=action;
    return node;
  };
  const text = (selector,value) => {$(selector).textContent=value};
  const message = (target,value) => target.replaceChildren(element('p',value,'empty'));
  let selected=null;
  let pendingAction=null;
  let confirming=false;
  let auditCursor=null;
  let loadingAudit=false;
  let loadingPromos=false;

  for (const fieldset of ['#grant-items','#promo-items']) {
    for (const [key,name] of Object.entries(names)) {
      const label=element('label',name);
      const input=element('input');
      input.type='number';
      input.min=0;
      input.max=key==='gold'||key==='exp'?100000000:100000;
      input.step=1;
      input.placeholder='0';
      input.dataset.resource=key;
      label.append(input);
      $(fieldset).append(label);
    }
  }

  for(const [label,items] of Object.entries({'Малая компенсация':{gems:200,gold:10000},'Награда события':{gems:500,tickets:5},'Призыв ×10':{tickets:10}})){
    $('#grant-presets').append(button(label,()=>{for(const input of $('#grant-items').querySelectorAll('input'))input.value=items[input.dataset.resource]||'';}));
  }
  async function loadOverview(){
    const target=$('#overview-results');message(target,'Загрузка…');
    try{const [promos,audit]=await Promise.all([accounts.admin.promos(),accounts.admin.audit(null)]);
      const active=promos.filter(p=>p.enabled&&new Date(p.expires_at)>Date.now()&&p.used<p.max_uses);
      target.replaceChildren(...[['Активные промокоды (из последних 100)',active.length],['Активации (последние 100 кодов)',promos.reduce((n,p)=>n+Number(p.used),0)],['Выдачи наград (последние 50 операций)',audit.filter(x=>x.event==='grant').length]].map(([label,n])=>{const e=element('article','','entry');e.append(element('b',format.format(n)),element('p',label));return e;}));
    }catch(error){message(target,error.message)}
  }
  $('#overview-refresh').onclick=loadOverview;
  async function playerDetails(player){
    const target=$('#player-details');target.replaceChildren();if(!player)return;
    message(target,'Загрузка профиля…');
    try{const p=await accounts.readPublicPlayer(player.nickname);if(selected!==player)return;
      if(!p){message(target,'Профиль недоступен');return;}
      const e=element('article','','entry');e.append(element('b',p.nickname||player.nickname),element('p','Уровень: '+(p.level??'—')+' · VIP XP: '+(p.vipXP??'—')));
      for(const h of p.team||[])e.append(element('p',h.id+' · Ур. '+(h.lvl??'—')+' · ★ '+(h.star??'—')));
      target.replaceChildren(e);
    }catch(error){if(selected===player)message(target,error.message)}
  }
  function collect(fieldset){
    const values=Array.from($(fieldset).querySelectorAll('input'))
      .filter(input=>input.valueAsNumber>0).map(input=>[input.dataset.resource,input.valueAsNumber]);
    if(!values.length)throw new Error('Укажите количество хотя бы одного ресурса.');
    return Object.fromEntries(values);
  }

  function confirm(title,description,action){
    text('#confirmation-title',title);
    text('#confirmation-info',description);
    text('#confirmation-status','');
    pendingAction=action;
    $('#confirmation').showModal();
  }

  $('#cancel').onclick=()=>$('#confirmation').close();
  $('#confirmation').addEventListener('cancel',event=>{if(confirming)event.preventDefault()});
  $('#confirmation').addEventListener('close',()=>{pendingAction=null});
  $('#confirm-form').onsubmit=async event=>{
    event.preventDefault();
    if(!pendingAction||confirming)return;
    confirming=true;
    $('#confirm').disabled=$('#cancel').disabled=true;
    text('#confirmation-status','Отправляем…');
    try{
      await pendingAction();
      $('#confirmation').close();
    }catch(error){text('#confirmation-status',error.message)}
    finally{
      confirming=false;
      $('#confirm').disabled=$('#cancel').disabled=false;
    }
  };

  function selectPlayer(player,selectedButton){
    selected=player;
    void playerDetails(player);
    for(const node of $('#players-result').querySelectorAll('button')){
      node.setAttribute('aria-pressed',String(node===selectedButton));
    }
    text('#selected-player',player?`Получатель · ${player.nickname}`:'Выберите игрока в результатах поиска');
    $('#grant-button').disabled=!player;
    text('#grant-status','');
  }

  $('#player-search').onsubmit=async event=>{
    event.preventDefault();
    const submit=event.currentTarget.querySelector('button');
    if(submit.disabled)return;
    const needle=$('#needle').value.trim();
    const results=$('#players-result');
    selectPlayer(null);
    submit.disabled=true;
    message(results,'Ищем игроков…');
    try{
      const players=await accounts.admin.players(needle);
      if(!players.length){message(results,'Игроков с таким ником или ID нет.');return}
      results.replaceChildren(...players.map(player=>{
        const node=button(player.nickname,()=>selectPlayer(player,node));
        node.className='player-result';
        node.setAttribute('aria-pressed','false');
        node.append(element('span',player.player_number==null?player.id:`Игровой ID #${player.player_number}`));
        return node;
      }));
    }catch(error){message(results,error.message)}
    finally{submit.disabled=false}
  };

  $('#grant-form').onsubmit=event=>{
    event.preventDefault();
    if(!selected)return;
    let reward;
    try{reward=collect('#grant-items')}
    catch(error){text('#grant-status',error.message);return}
    const player=selected;
    const note=$('#grant-note').value.trim();
    if(note.length<3){text('#grant-status','Укажите причину выдачи.');return}
    const requestId=crypto.randomUUID();
    const displayId=player.player_number==null?player.id:`Игровой ID #${player.player_number}`;
    confirm('Отправить награду?',`${player.nickname}\n${displayId}\n\n${describe(reward)}\n${note}`,async ()=>{
      await accounts.admin.grant(requestId,player.id,reward,note);
      $('#grant-form').reset();
      text('#grant-status',`Награда отправлена в почту игрока ${player.nickname}.`);
    });
  };

  function defaultExpiry(){
    const expires=new Date(Date.now()+7*86400000);
    expires.setMinutes(expires.getMinutes()-expires.getTimezoneOffset());
    $('#promo-expiry').value=expires.toISOString().slice(0,16);
  }
  defaultExpiry();

  $('#generate-code').onclick=()=>{
    const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const random=crypto.getRandomValues(new Uint8Array(8));
    $('#promo-code').value='RIFT-'+Array.from(random,n=>alphabet[n%alphabet.length]).join('');
  };

  $('#promo-form').onsubmit=event=>{
    event.preventDefault();
    let reward;
    try{reward=collect('#promo-items')}
    catch(error){text('#promo-status',error.message);return}
    const code=$('#promo-code').value.trim().toUpperCase();
    const uses=$('#promo-uses').valueAsNumber;
    const ends=new Date($('#promo-expiry').value);
    if(!Number.isFinite(ends.getTime())||ends<=Date.now()){
      text('#promo-status','Выберите дату окончания в будущем.');
      return;
    }
    confirm('Создать промокод?',`${code} · ${format.format(uses)} активаций\nДо ${date(ends)}\n\n${describe(reward)}`,async ()=>{
      const created=await accounts.admin.createPromo(code,reward,uses,ends.toISOString());
      $('#promo-form').reset();
      defaultExpiry();
      text('#promo-status',`Промокод ${created} создан.`);
      void loadPromos();
    });
  };

  function promoEntry(promo){
    const entry=element('article','','entry');
    const heading=element('div','','entry-header');
    const expired=new Date(promo.expires_at)<=Date.now();
    const depleted=promo.used>=promo.max_uses;
    const open=promo.enabled&&!expired&&!depleted;
    const status=expired?'Истёк':depleted?'Исчерпан':open?'Активен':'Отключён';
    heading.append(element('b',promo.code),element('span',status,'entry-state'+(open?'':' inactive')));
    const row=element('div','','row');
    const copy=button('Копировать',async ()=>{
      try{await navigator.clipboard.writeText(promo.code);copy.textContent='Скопировано'}
      catch{copy.textContent=promo.code}
    });
    row.append(copy);
    if(!expired&&!depleted){
      const next=!promo.enabled;
      row.append(button(next?'Включить':'Отключить',()=>{
        confirm(next?'Включить промокод?':'Отключить промокод?',promo.code,async ()=>{
          await accounts.admin.togglePromo(promo.code,next);
          void loadPromos();
        });
      }));
    }
    entry.append(heading,element('small',`${promo.used} / ${promo.max_uses} активаций · До ${date(promo.expires_at)}`),
      element('p',describe(promo.items)),row);
    return entry;
  }

  async function loadPromos(){
    if(loadingPromos)return;
    const results=$('#promo-list');
    loadingPromos=$('#promo-refresh').disabled=true;
    message(results,'Загружаем промокоды…');
    try{
      const promos=await accounts.admin.promos();
      if(promos.length)results.replaceChildren(...promos.map(promoEntry));
      else message(results,'Промокодов пока нет.');
    }catch(error){message(results,error.message)}
    finally{loadingPromos=$('#promo-refresh').disabled=false}
  }

  function auditEntry(row){
    const labels={grant:'Выдача награды',promo_create:'Создание промокода',promo_enable:'Включение промокода',promo_disable:'Отключение промокода'};
    const entry=element('article','','entry');
    entry.dataset.event=row.event;
    entry.hidden=!!$('#audit-filter').value&&row.event!==$('#audit-filter').value;
    const details=row.details||{};
    entry.append(element('b',labels[row.event]||row.event),
      element('small',`${row.actor||'Удалённый аккаунт'}${row.recipient?' → '+row.recipient:''} · ${date(row.created_at)}`),
      element('p',[details.code,describe(details.reward),details.note].filter(Boolean).join(' · ')));
    return entry;
  }

  async function loadAudit(reset){
    if(loadingAudit||(!reset&&auditCursor===null))return;
    const results=$('#audit-list');
    loadingAudit=$('#audit-refresh').disabled=$('#audit-more').disabled=true;
    if(reset)message(results,'Загружаем журнал…');
    try{
      const rows=await accounts.admin.audit(reset?null:auditCursor);
      auditCursor=rows.length===50?rows.at(-1).id:null;
      if(reset)results.replaceChildren();
      if(rows.length)results.append(...rows.map(auditEntry));
      else if(reset)message(results,'Операций пока нет.');
      $('#audit-more').hidden=auditCursor===null;
    }catch(error){
      if(reset)message(results,error.message);
      else results.append(element('p',error.message,'empty'));
    }finally{loadingAudit=$('#audit-refresh').disabled=$('#audit-more').disabled=false}
  }

  $('#audit-filter').onchange=()=>{for(const e of $('#audit-list').querySelectorAll('[data-event]'))e.hidden=!!$('#audit-filter').value&&e.dataset.event!==$('#audit-filter').value;};
  $('#promo-refresh').onclick=loadPromos;
  $('#audit-refresh').onclick=()=>loadAudit(true);
  $('#audit-more').onclick=()=>loadAudit(false);
  for(const tab of document.querySelectorAll('[data-view]')){
    tab.onclick=()=>{
      for(const other of document.querySelectorAll('[data-view]')){
        if(other===tab)other.setAttribute('aria-current','page');
        else other.removeAttribute('aria-current');
        document.getElementById(other.dataset.view).hidden=other!==tab;
      }
      if(tab.dataset.view==='overview')void loadOverview();
      if(tab.dataset.view==='promos')void loadPromos();
      if(tab.dataset.view==='audit')void loadAudit(true);
    };
  }

  async function start(){
    if(!accounts.configured){
      text('#gate-title','Облачный вход не подключён');
      text('#gate-status','Подключите Supabase и примените миграцию наград, чтобы открыть панель.');
      $('#setup').hidden=false;
      return;
    }
    const session=await accounts.restore({progress:false});
    const active=accounts.active;
    if(active?.kind!=='cloud'){
      text('#gate-title','Войдите в облачный аккаунт');
      text('#gate-status','Используйте тот же Google или Apple аккаунт, который привязан к игре.');
      $('#cloud-login').hidden=false;
      for(const login of document.querySelectorAll('[data-provider]')){
        login.onclick=async ()=>{
          login.disabled=true;
          try{await accounts.oauth(login.dataset.provider)}
          catch(error){text('#gate-status',error.message);login.disabled=false}
        };
      }
      return;
    }
    $('#signout').hidden=false;
    $('#signout').onclick=async ()=>{
      $('#signout').disabled=true;
      try{await accounts.signOut();location.reload()}
      catch(error){
        text('#gate-title','Не удалось выйти');
        text('#gate-status',error.message);
        $('#gate').hidden=false;
        $('#signout').disabled=false;
      }
    };
    if(!active.nickname){
      text('#gate-title','Создайте профиль в игре');
      text('#gate-status',session?.error||'Откройте игру с этим аккаунтом и выберите ник, затем вернитесь сюда.');
      return;
    }
    try{
      const admin=await accounts.admin.identity();
      text('#identity',admin.nickname);
      $('#identity').hidden=false;
      $('#gate').hidden=true;
      $('#workspace').hidden=false;
    }catch(error){
      text('#gate-title',error.reason==='ADMIN_REQUIRED'?'Доступ к управлению ограничен':'Проверка доступа');
      text('#gate-status',error.message);
      $('#own-id').value=active.id;
      $('#player-id').hidden=false;
      $('#setup').hidden=false;
      $('#copy-id').onclick=async ()=>{
        try{await navigator.clipboard.writeText(active.id);text('#copy-id','Скопировано')}
        catch{$('#own-id').select()}
      };
    }
  }

  start().catch(error=>{
    text('#gate-title','Ошибка подключения');
    text('#gate-status',error.message);
  });
}
