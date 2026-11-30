const NeonAccounts = (() => {
  const config=window.NEON_AUTH||{};
  const sessionKey='neonrift_device_session_v1';
  const guestKey='neonrift_save_v1';
  const iterations=600000;
  const accents=['violet','cyan','amber'];
  const encoder=new TextEncoder();
  let active=null,client=null,opening=null,restoreSave=null,revision=null;
  let queued=null,timer=0,sending=null,claiming=false,conflict=false;
  let sdkPromise=null;
  function projectOrigin(value){
    try{
      const url=new URL(value);
      if(url.protocol==='https:'&&/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname)&&
        !url.username&&!url.password&&!url.port&&url.pathname==='/'&&!url.search&&!url.hash)return url.origin;
    }catch{}
    return null;
  }
  function isPublishableKey(value){
    if(typeof value!=='string')return false;
    if(/^sb_publishable_[A-Za-z0-9_-]+$/.test(value))return true;
    const parts=value.split('.');
    if(parts.length!==3||!parts.every(part=>/^[A-Za-z0-9_-]+$/.test(part)))return false;
    try{
      return JSON.parse(atob(parts[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='anon';
    }catch{return false}
  }
  const origin=projectOrigin(config.url);
  const configured=Boolean(origin&&isPublishableKey(config.publishableKey));

  const nickname=value=>String(value||'').normalize('NFC').trim().replace(/ +/g,' ');
  const validNick=value=>/^[\p{L}\p{N}][\p{L}\p{N}_ -]{1,18}[\p{L}\p{N}]$/u.test(value);
  const normalizeLogin=value=>String(value||'').normalize('NFKC').trim().toLowerCase().replace(/@neonrift\.invalid$/,'');
  const validLogin=value=>/^[a-z0-9][a-z0-9._-]{2,23}$/.test(value);
  const gameKey=()=>active?`neonrift_${active.kind}_${active.id}_save`:guestKey;
  const syncKey=()=>gameKey()+'_pending';
  const random=()=>crypto.getRandomValues(new Uint8Array(16));
  const toHex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');

  function db(){
    if(!opening)opening=new Promise((resolve,reject)=>{
      const request=indexedDB.open('neonrift_accounts',1);
      request.onupgradeneeded=()=>{
        const store=request.result.createObjectStore('accounts',{keyPath:'id'});
        store.createIndex('login','login',{unique:true});
      };
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
      request.onblocked=()=>reject(new Error('Закройте другие вкладки игры и повторите.'));
    }).catch(error=>{opening=null;throw error});
    return opening;
  }

  async function deviceRequest(mode,operation){
    const base=await db();
    return new Promise((resolve,reject)=>{
      const tx=base.transaction('accounts',mode);
      let req;
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error||new Error('Хранилище устройства недоступно.'));
      req=operation(tx.objectStore('accounts'));
    });
  }

  async function passwordHash(password,salt){
    if(!globalThis.crypto?.subtle)throw new Error('Для входа откройте игру по HTTPS.');
    const secret=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations,salt},secret,256);
    return new Uint8Array(bits);
  }
  function passwordOk(password){return password.length>=8&&password.length<=128}
  function equal(a,b){
    let difference=a.length^b.length;
    for(let i=0;i<a.length;i++)difference|=a[i]^b[i];
    return difference===0;
  }
  function publicIdentity(record){
    const {id,login,nickname,avatar,accent}=record;
    return {kind:'device',id,login,nickname,avatar,accent};
  }

  async function deviceSignUp(login,password,name,progress){
    if(!validLogin(login))throw new Error('Логин должен содержать 3–24 латинских символа, цифры, точку, дефис или подчёркивание.');
    if(!passwordOk(password))throw new Error('Введите пароль длиной от 8 до 128 символов.');
    if(!validNick(name))throw new Error('Введите ник длиной от 3 до 20 символов.');
    const salt=random(),hash=await passwordHash(password,salt);
    const record={id:toHex(random()),login,nickname:name,salt,hash,avatar:'',accent:accents[0]};
    if(!active&&progress)localStorage.setItem(`neonrift_device_${record.id}_save`,progress);
    try{await deviceRequest('readwrite',s=>s.add(record))}
    catch(error){
      localStorage.removeItem(`neonrift_device_${record.id}_save`);
      if(error.name==='ConstraintError')throw new Error('Этот игровой логин уже занят на устройстве.');
      throw error;
    }
    localStorage.setItem(sessionKey,record.id);
    return record.id;
  }

  async function deviceSignIn(login,password){
    if(!validLogin(login)||!passwordOk(password))throw new Error('Неверный игровой логин или пароль.');
    const record=await deviceRequest('readonly',s=>s.index('login').get(login));
    const hash=await passwordHash(password,record?.salt||random());
    if(!record||!equal(hash,record.hash))throw new Error('Неверный игровой логин или пароль.');
    localStorage.setItem(sessionKey,record.id);
  }

  async function cloud(){
    if(!configured)return null;
    if(client)return client;
    if(!sdkPromise)sdkPromise=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='third-party/supabase-2.89.0.js';
      script.integrity='sha384-sddcMIX7Ar6auuLM3TihDPYO6uOeMYsjtmZKfi8V83eeqdFWdnpAtk90odEwbXjh';
      script.onload=()=>{
        const sdk=window.supabase;
        if(typeof sdk?.createClient==='function')resolve(sdk);
        else reject(new Error('Модуль облачного входа недоступен.'));
      };
      script.onerror=()=>{script.remove();reject(new Error('Модуль облачного входа недоступен.'))};
      document.head.appendChild(script);
    }).catch(error=>{sdkPromise=null;throw error});
    const sdk=await sdkPromise;
    return client??=sdk.createClient(origin,config.publishableKey,{
      auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true},
    });
  }

  const offlineProfileKey=()=>gameKey()+'_identity';
  function rememberProfile(){
    if(active?.kind!=='cloud'||!active.nickname)return;
    const {nickname,avatar,accent,playerNumber}=active;
    try{localStorage.setItem(offlineProfileKey(),JSON.stringify({nickname,avatar,accent,playerNumber,revision}))}catch{}
  }
  function restoreOfflineProfile(){
    try{
      const profile=JSON.parse(localStorage.getItem(offlineProfileKey()));
      if(!profile||!validNick(profile.nickname))return false;
      const {nickname,avatar,accent,playerNumber}=profile;
      Object.assign(active,{nickname,avatar,accent,playerNumber});
      revision=Number.isSafeInteger(profile.revision)?profile.revision:null;
      const current=localStorage.getItem(gameKey());
      if(revision!==null&&current&&localStorage.getItem(syncKey())===String(revision))queued=current;
      return true;
    }catch{return false}
  }

  async function restore({progress=true}={}){
    try{
      if(configured){
        try{
          const remote=await cloud();
          const {data:{session}}=await remote.auth.getSession();
          if(session){
            const id=session.user.id;
            active={kind:'cloud',id,nickname:'',avatar:'',accent:accents[0]};
            const [profile,save]=await Promise.all([
              remote.from('neon_profiles').select('nickname,avatar,accent').eq('id',id).maybeSingle(),
              progress?remote.from('neon_progress').select('data,revision').eq('id',id).maybeSingle():null,
            ]);
            if(profile.error)throw profile.error;
            if(profile.data){
              Object.assign(active,profile.data);
              await loadPlayerNumber();
            }
            if(save&&!save.error){
              revision=save.data?.revision??0;
              restoreSave=save.data?JSON.stringify(save.data.data):null;
              const pending=localStorage.getItem(syncKey());
              if(pending!==null){
                const current=localStorage.getItem(gameKey());
                if(Number(pending)===revision&&current){
                  restoreSave=current;
                  syncLater(current);
                }else{
                  if(current)localStorage.setItem(gameKey()+'_conflict',current);
                  localStorage.removeItem(syncKey());
                  conflict=true;
                }
              }
            }
            rememberProfile();
            if(location.search.includes('code='))history.replaceState(null,'',location.pathname);
            return conflict?{...active,error:'Облачный прогресс изменился. Локальная копия сохранена.'}:active;
          }
        }catch{
          if(active){
            if(restoreOfflineProfile())return {...active,error:'Открыта локальная копия профиля'};
            throw new Error('Не удалось загрузить облачный профиль.');
          }
        }
      }
      const id=localStorage.getItem(sessionKey);
      if(id){
        const record=await deviceRequest('readonly',s=>s.get(id));
        if(record)active=publicIdentity(record);
        else localStorage.removeItem(sessionKey);
      }
    }catch(error){return {error:error.message}}
    return active;
  }

  async function oauth(provider){
    if(!configured)throw new Error('Этот способ входа пока не подключён.');
    const remote=await cloud();
    const {error}=await remote.auth.signInWithOAuth({provider,options:{redirectTo:new URL(location.pathname,location.origin).href}});
    if(error)throw new Error('Не удалось открыть вход. Попробуйте ещё раз.');
  }

  async function loadPlayerNumber(){
    const {data}=await client.rpc('neon_my_player_number');
    if(typeof data==='string'&&/^[0-9]+$/.test(data))active.playerNumber=data;
  }

  async function setNickname(name){
    if(!active||active.kind!=='cloud'||active.nickname)throw new Error('Ник уже выбран.');
    if(!validNick(name))throw new Error('Введите ник длиной от 3 до 20 символов.');
    const {error}=await client.from('neon_profiles').insert({id:active.id,nickname:name});
    if(error)throw new Error(error.code==='23505'?'Этот ник уже занят.':'Не удалось сохранить ник.');
    active.nickname=name;
    await loadPlayerNumber();
    rememberProfile();
  }

  async function customize(avatar,accent){
    if(!active)return;
    if(!accents.includes(accent))throw new Error('Выберите оформление профиля.');
    if(active.kind==='device'){
      const record=await deviceRequest('readonly',s=>s.get(active.id));
      await deviceRequest('readwrite',s=>s.put({...record,avatar,accent}));
    }else{
      const {error}=await client.from('neon_profiles').update({avatar,accent}).eq('id',active.id);
      if(error)throw new Error('Не удалось сохранить оформление.');
    }
    Object.assign(active,{avatar,accent});
    rememberProfile();
  }

  const clanMessages={
    PROFILE_REQUIRED:'Сначала завершите настройку профиля.',
    CLAN_DESIGN_INVALID:'Выберите эмблему, форму и цвет из списка.',
    CLAN_CLOSED:'Этот клан закрыл свободное вступление.',
    LEADER_REQUIRED:'Режим вступления может менять глава клана.',
    INVITE_NOT_FOUND:'Приглашение не найдено.',
    ALREADY_MEMBER:'Вы уже состоите в клане.',
    CLAN_REQUIRED:'Вступите в клан или создайте свой.',
    STAGE_CHANGED:'Открылся другой этап. Обновите экран.',
    ATTEMPT_PENDING:'Сначала завершите начатую попытку.',
    NO_ATTEMPTS:'Попытки на сегодня закончились.',
    RAID_LOCKED:'Для рейда сначала нанесите урон в бою на этом этапе.',
    ATTEMPT_NOT_FOUND:'Попытка не найдена.',
    ATTEMPT_EXPIRED:'Время попытки истекло.',
  };
  async function clanRequest(name,payload){
    const {data,error}=await client.rpc('neon_clan_'+name,payload);
    if(error){
      const message=error.code==='23505'?'Название уже занято.':
        ['23514','23502'].includes(error.code)?clanMessages.CLAN_DESIGN_INVALID:clanMessages[error.message];
      throw Object.assign(new Error(message||'Связь с кланом недоступна. Повторите попытку.'),{code:error.message,rpcCode:error.code});
    }
    return data;
  }
  async function readClan(){
    try{return await clanRequest('overview')}
    catch(e){if(e.rpcCode!=='PGRST202')throw e}
    const state=await clanRequest('status');
    if(!state)return null;
    try{return {...state,openJoin:await clanRequest('join_mode')}}
    catch{return state}
  }
  const listOpenClans=()=>clanRequest('directory');
  const joinOpenClan=id=>joinAndRead('join_open',{destination:id});
  const setClanOpen=open=>clanRequest('set_open',{is_open:open});
  async function readPublicPlayer(name){
    if(active?.kind!=='cloud'||!client)throw new Error('Войдите в облачный аккаунт.');
    const {data,error}=await client.rpc('neon_public_player',{player_name:name});
    if(error||!data)throw new Error('Профиль недоступен.');
    return data;
  }
  async function readArena(){
    if(active?.kind!=='cloud'||!client)throw new Error('Войдите в облачный аккаунт.');
    await sync();
    const {data,error}=await client.rpc('neon_arena_players');
    if(error)throw new Error('Не удалось загрузить игроков арены.');
    return data;
  }
  async function joinAndRead(action,payload){
    const state=await clanRequest(action,payload);
    try{return await readClan()||state}
    catch{return state}
  }
  const setClanRole=(target,new_role)=>clanRequest('set_role',{target,new_role});
  const kickClanMember=target=>clanRequest('kick',{target});
  const rallyClan=()=>clanRequest('rally');
  const leaveClan=()=>clanRequest('leave');
  const deleteClan=()=>clanRequest('delete');
  const joinClan=code=>joinAndRead('join',{code});
  const beginClan=(mode,stage)=>clanRequest('begin',{attempt_mode:mode,expected_stage:stage});
  const finishClan=(id,damage)=>clanRequest('finish',{attempt_id:id,reported_damage:damage});

  const designPayload=({emblem,shape,color})=>({emblem_name:emblem,shield_name:shape,color_name:color});
  const createClan=(name,design)=>clanRequest('create_designed',{clan_name:name,...designPayload(design)});
  const updateClanDesign=design=>clanRequest('update_design',designPayload(design));

  async function chatRequest(action,channel,body){
    if(active?.kind!=='cloud'||!client)throw new Error('Для чата войдите в облачный аккаунт.');
    const params=action==='send'?{channel,text_body:body}:{channel};
    const {data,error}=await client.rpc('neon_chat_'+action,params);
    if(error){
      const messages={CHAT_AUTH_REQUIRED:'Завершите настройку облачного профиля.',
        CHAT_CLAN_REQUIRED:'Вступите в клан, чтобы читать его чат.',
        CHAT_LENGTH:'Сообщение должно содержать от 1 до 280 символов.',
        CHAT_RATE_LIMIT:'Подождите несколько секунд перед следующим сообщением.'};
      throw new Error(messages[error.message]||'Чат временно недоступен.');
    }
    return data;
  }
  const readChat=channel=>chatRequest('list',channel);
  const sendChat=(channel,body)=>chatRequest('send',channel,body);

  async function signOut(){
    if(active?.kind==='cloud'){
      clearTimeout(timer);
      await sync();
      const {error}=await client.auth.signOut({scope:'local'});
      if(error)throw new Error('Не удалось выйти из аккаунта.');
    }
    localStorage.removeItem(sessionKey);
  }

  const rewardErrors={
    ADMIN_REQUIRED:'У аккаунта нет прав администратора.',
    PROFILE_REQUIRED:'Войдите через облачный аккаунт и выберите ник в игре.',
    INVALID_SEARCH:'Введите игровой ID или минимум два символа ника.',
    INVALID_REWARD:'Проверьте вид и количество ресурсов.',
    INVALID_NOTE:'Укажите причину выдачи от 3 до 180 символов.',
    PLAYER_NOT_FOUND:'Профиль игрока больше недоступен.',
    REQUEST_MISMATCH:'Запрос уже использован для другой выдачи. Откройте форму заново.',
    INVALID_PROMO:'Используйте 4–24 латинские буквы, цифры или дефис. Выберите свободное имя.',
    INVALID_PROMO_LIMIT:'Проверьте лимит и дату окончания. Срок должен быть в пределах года.',
    PROMO_EXISTS:'Такой промокод уже существует.',
    PROMO_UNAVAILABLE:'Промокод недействителен, отключён или закончился его лимит.',
    PROMO_REDEEMED:'Вы уже активировали этот промокод.',
    PROMO_RATE:'Слишком много попыток. Повторите через минуту.',
    MAIL_ALREADY_CLAIMED:'Награда уже получена или письмо недоступно.',
  };

  async function rewardRequest(name,payload){
    if(active?.kind!=='cloud'||!active.nickname||!client)throw new Error(rewardErrors.PROFILE_REQUIRED);
    const {data,error}=await client.rpc('neon_'+name,payload);
    const reason=error?.message||data?.error;
    if(reason){
      const message=error?.code==='PGRST202'?'Модуль наград ещё не подключён на сервере.':
        rewardErrors[reason]||(error?.code==='40001'?'Обновите игру, чтобы загрузить последнюю облачную копию.':'Связь с сервером недоступна. Повторите попытку.');
      throw Object.assign(new Error(message),{code:error?.code,reason});
    }
    return data;
  }

  const admin={
    identity:()=>rewardRequest('admin_identity'),
    players:search_term=>rewardRequest('admin_players',{search_term}),
    grant:(request_id,player_id,reward,note)=>rewardRequest('admin_grant',{request_id,player_id,reward,note}),
    createPromo:(promo,reward,uses,ends)=>rewardRequest('admin_create_promo',{promo,reward,uses,ends}),
    togglePromo:(promo,active)=>rewardRequest('admin_toggle_promo',{promo,active}),
    promos:()=>rewardRequest('admin_promos'),
    audit:before_id=>rewardRequest('admin_audit',{before_id}),
  };
  const rewardInbox=()=>rewardRequest('reward_inbox');
  const redeemPromo=promo=>rewardRequest('redeem_promo',{promo});

  function scheduleSync(){
    clearTimeout(timer);
    if(queued&&!conflict&&!claiming)timer=setTimeout(sync,800);
  }

  function syncLater(raw){
    if(active?.kind!=='cloud'||!active.nickname||revision===null||conflict)return;
    queued=raw;
    try{localStorage.setItem(syncKey(),String(revision))}catch{}
    scheduleSync();
  }

  function saveConflict(raw){
    conflict=true;
    try{localStorage.setItem(gameKey()+'_conflict',queued||raw)}catch{}
    window.dispatchEvent(new Event('neon-save-conflict'));
  }

  async function sendProgress(raw){
    try{
      const {data,error}=await client.rpc('neon_save_progress',{payload:JSON.parse(raw),expected_revision:revision});
      if(error){
        if(error.code==='40001')saveConflict(raw);
        else queued=queued||raw;
      }else{
        revision=Number(data);
        rememberProfile();
        try{
          if(queued)localStorage.setItem(syncKey(),String(revision));
          else localStorage.removeItem(syncKey());
        }catch{}
      }
    }catch{queued=queued||raw}
  }

  function sync(){
    if(sending)return sending;
    if(!queued||conflict||claiming)return;
    const raw=queued;
    queued=null;
    sending=sendProgress(raw).finally(()=>{
      sending=null;
      // A failed network request waits for the next save or an online event.
      if(queued!==raw)scheduleSync();
    });
    return sending;
  }

  async function claimRewards(ids,getRaw,applyCredits){
    if(conflict)throw new Error('Обновите игру, чтобы загрузить последнюю облачную копию.');
    if(claiming)throw new Error('Письма уже обрабатываются.');
    claiming=true;
    clearTimeout(timer);
    let submitted;
    try{
      await sending;
      if(conflict||revision===null)throw new Error('Обновите игру, чтобы загрузить облачное сохранение.');
      submitted=getRaw();
      const result=await rewardRequest('claim_reward_mail',{
        mail_ids:ids,payload:JSON.parse(submitted),expected_revision:revision,
      });
      revision=Number(result.revision);
      rememberProfile();
      queued=null;
      try{localStorage.removeItem(syncKey())}catch{}
      // Apply the delta to the live save, retaining edits made while the request was pending.
      return applyCredits(result.credits);
    }catch(error){
      if(error.code==='40001')saveConflict(getRaw()||submitted);
      throw error;
    }finally{
      claiming=false;
      scheduleSync();
    }
  }
  window.addEventListener('online',()=>{if(queued)sync()});
  return {accents, configured,nickname,validNick,normalizeLogin,deviceSignUp,deviceSignIn,oauth,
    restore,setNickname,customize,signOut,gameKey,syncLater,readClan,createClan,updateClanDesign,joinClan,leaveClan,deleteClan,setClanRole,kickClanMember,rallyClan,listOpenClans,joinOpenClan,setClanOpen,readPublicPlayer,readArena,beginClan,finishClan,readChat,sendChat,
    admin,rewardInbox,redeemPromo,claimRewards,
    get active(){return active},get restoreSave(){return restoreSave}};
})();
