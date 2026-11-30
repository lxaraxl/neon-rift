const ClanBosses = (() => {
  const maxTries=3;
  const stages=[
    {id:'forge',name:'Горн Пепельников',attack:'Раскол печати',el:'fire',color:'#ff9863',max:7200,cap:5400,atk:220,def:66,level:20,
      rule:'Две ближайшие цели · удар по меткам',items:{guildCoins:300,gold:30000}},
    {id:'hydra',name:'Гидра Осколков',attack:'Кристальный разряд',el:'storm',color:'#6cf4f1',max:18000,cap:13000,atk:440,def:100,level:38,
      rule:'До трёх целей · цепь разрядов',items:{guildCoins:450,gold:65000,cores:3}},
    {id:'regent',name:'Регент Пустоты',attack:'Разлом трона',el:'void',color:'#da93ff',max:36000,cap:24000,atk:740,def:145,level:60,
      rule:'Тыл противника · проклятие',items:{guildCoins:750,gold:120000,tickets:5}},
    {"id":"forge","name":"Страж Лунных Врат","attack":"Раскол печати","el":"fire","color":"#ff9863","max":45000,"cap":29250,"atk":829,"def":160,"level":68,"rule":"Две ближайшие цели · удар по меткам","items":{"guildCoins":900,"gold":155000,"tickets":5}},
    {"id":"hydra","name":"Королева инея","attack":"Кристальный разряд","el":"storm","color":"#6cf4f1","max":56300,"cap":36595,"atk":928,"def":175,"level":76,"rule":"До трёх целей · цепь разрядов","items":{"guildCoins":1050,"gold":190000,"tickets":5}},
    {"id":"regent","name":"Пожиратель звёзд","attack":"Разлом трона","el":"void","color":"#da93ff","max":70300,"cap":45695,"atk":1040,"def":193,"level":84,"rule":"Тыл противника · проклятие","items":{"guildCoins":1200,"gold":225000,"tickets":6}},
    {"id":"forge","name":"Алый колосс","attack":"Раскол печати","el":"fire","color":"#ff9863","max":87900,"cap":57135,"atk":1164,"def":212,"level":92,"rule":"Две ближайшие цели · удар по меткам","items":{"guildCoins":1350,"gold":260000,"tickets":6}},
    {"id":"hydra","name":"Грозовой архонт","attack":"Кристальный разряд","el":"storm","color":"#6cf4f1","max":109900,"cap":71435,"atk":1304,"def":234,"level":100,"rule":"До трёх целей · цепь разрядов","items":{"guildCoins":1500,"gold":295000,"tickets":6}},
    {"id":"regent","name":"Хранитель бездны","attack":"Разлом трона","el":"void","color":"#da93ff","max":137300,"cap":89245,"atk":1461,"def":257,"level":108,"rule":"Тыл противника · проклятие","items":{"guildCoins":1650,"gold":330000,"tickets":7}},
    {"id":"forge","name":"Пепельный дракон","attack":"Раскол печати","el":"fire","color":"#ff9863","max":171700,"cap":111605,"atk":1636,"def":283,"level":116,"rule":"Две ближайшие цели · удар по меткам","items":{"guildCoins":1800,"gold":365000,"tickets":7}},
    {"id":"hydra","name":"Зеркальная ведьма","attack":"Кристальный разряд","el":"storm","color":"#6cf4f1","max":214600,"cap":139490,"atk":1832,"def":311,"level":124,"rule":"До трёх целей · цепь разрядов","items":{"guildCoins":1950,"gold":400000,"tickets":7}},
    {"id":"regent","name":"Титан затмения","attack":"Разлом трона","el":"void","color":"#da93ff","max":268200,"cap":174330,"atk":2052,"def":342,"level":132,"rule":"Тыл противника · проклятие","items":{"guildCoins":2100,"gold":435000,"tickets":8}},
    {"id":"forge","name":"Ледяной император","attack":"Раскол печати","el":"fire","color":"#ff9863","max":335300,"cap":217945,"atk":2298,"def":376,"level":140,"rule":"Две ближайшие цели · удар по меткам","items":{"guildCoins":2250,"gold":470000,"tickets":8}},
    {"id":"hydra","name":"Серафим бури","attack":"Кристальный разряд","el":"storm","color":"#6cf4f1","max":419100,"cap":272415,"atk":2574,"def":414,"level":148,"rule":"До трёх целей · цепь разрядов","items":{"guildCoins":2400,"gold":505000,"tickets":8}},
    {"id":"regent","name":"Князь теней","attack":"Разлом трона","el":"void","color":"#da93ff","max":523900,"cap":340535,"atk":2883,"def":455,"level":156,"rule":"Тыл противника · проклятие","items":{"guildCoins":2550,"gold":540000,"tickets":9}},
    {"id":"forge","name":"Феникс хаоса","attack":"Раскол печати","el":"fire","color":"#ff9863","max":654800,"cap":425620,"atk":3229,"def":501,"level":164,"rule":"Две ближайшие цели · удар по меткам","items":{"guildCoins":2700,"gold":575000,"tickets":9}},
    {"id":"hydra","name":"Астральный змей","attack":"Кристальный разряд","el":"storm","color":"#6cf4f1","max":818500,"cap":532025,"atk":3616,"def":551,"level":172,"rule":"До трёх целей · цепь разрядов","items":{"guildCoins":2850,"gold":610000,"tickets":9}},
    {"id":"regent","name":"Судья вечности","attack":"Разлом трона","el":"void","color":"#da93ff","max":1023200,"cap":665080,"atk":4050,"def":606,"level":180,"rule":"Тыл противника · проклятие","items":{"guildCoins":3000,"gold":645000,"tickets":10}},
    {"id":"forge","name":"Владыка небес","attack":"Раскол печати","el":"fire","color":"#ff9863","max":1279000,"cap":831350,"atk":4536,"def":666,"level":188,"rule":"Две ближайшие цели · удар по меткам","items":{"guildCoins":3150,"gold":680000,"tickets":10}},
    {"id":"hydra","name":"Сердце Разлома","attack":"Кристальный разряд","el":"storm","color":"#6cf4f1","max":1598700,"cap":1039155,"atk":5081,"def":733,"level":196,"rule":"До трёх целей · цепь разрядов","items":{"guildCoins":3300,"gold":715000,"tickets":10}},
  ];
  const profiles=[["Лунная печать","nearest",2,"slash","#c4cfff"],["Ледяная корона","all",5,"frost","#a9eaff"],["Падение звезды","back",2,"vortex","#e6b3ff"],["Алый раскол","nearest",3,"slash","#ff626c"],["Гнев небес","all",5,"bolt","#8ceaff"],["Печать бездны","back",3,"vortex","#a88aff"],["Пепельное дыхание","nearest",3,"fire","#ff9b58"],["Зеркальный разряд","back",2,"bolt","#d5caff"],["Кольцо затмения","all",5,"vortex","#d9a0ff"],["Вечная мерзлота","nearest",3,"frost","#a4eaff"],["Крылья грозы","all",5,"bolt","#a6faff"],["Клинки ночи","back",3,"slash","#bb92ff"],["Огненное возрождение","all",5,"fire","#ffbf72"],["Астральная цепь","nearest",3,"bolt","#a8c7ff"],["Приговор вечности","back",3,"vortex","#ffe2a1"],["Небесный меч","nearest",2,"slash","#fff0b8"],["Коллапс Разлома","all",5,"vortex","#f29cff"]];
  profiles.forEach(([attack,target,count,effect,color],i)=>{
    const stage=stages[i+3];
    Object.assign(stage,{attack,target,count,effect,color,rule:(target==='all'?'Весь отряд':target==='back'?'Задний ряд':'Ближайшие цели')+' · '+attack});
  });
  const profile=name=>stages.find(s=>s.name===name);
  const art=stage=>`art/clan-bosses/${stage.id}.webp`;
  const raidDamage=best=>best>0?Math.max(1,Math.floor(best*.75)):0;
  const utcDay=()=>new Date().toISOString().slice(0,10);
  const expired=ticket=>ticket.expires<=Date.now();

  function local(guild,name,save){
    const progress=guild.bossRun||={stage:1,hp:stages[0].max,attempts:0,day:utcDay(),best:0,cleared:0};
    function status(){
      if(progress.stage===4&&progress.hp===0&&progress.cleared===3){progress.hp=stages[3].max;save()}
      const date=utcDay();
      if(progress.day!==date){progress.day=date;progress.attempts=0;save()}
      const pending=progress.pending;
      return {name:guild.clan.name,crest:guild.clan.crest,leader:true,members:[{name,leader:true}],
        stage:progress.stage,hp:progress.hp,tries:maxTries-progress.attempts,best:progress.best,
        pending:pending&&!expired(pending)?pending.mode:null,
        awards:stages.slice(0,progress.cleared).map((stage,i)=>({id:'local:'+i,stage:i+1,items:stage.items}))};
    }
    async function begin(mode,stage){
      const current=status();
      if(current.stage!==stage||current.hp<=0)throw new Error('Открылся другой этап. Обновите экран.');
      if(current.pending){
        if(current.pending===mode)return progress.pending;
        throw new Error('Сначала завершите начатую попытку.');
      }
      if(current.tries<=0)throw new Error('Попытки на сегодня закончились.');
      if(mode==='raid'&&!current.best)throw new Error('Для рейда сначала нанесите урон в бою на этом этапе.');
      progress.attempts++;
      const ticket={id:crypto.randomUUID(),stage,hp:current.hp,mode,raid:raidDamage(current.best),expires:Date.now()+900000};
      progress.pending=ticket;save();
      return ticket;
    }
    async function finish(id,damage){
      if(progress.last?.id===id)return {...progress.last,state:status()};
      const ticket=progress.pending;
      if(ticket?.id!==id)throw Object.assign(new Error('Попытка не найдена.'),{code:'ATTEMPT_NOT_FOUND'});
      if(expired(ticket))throw Object.assign(new Error('Время попытки истекло.'),{code:'ATTEMPT_EXPIRED'});
      const stage=stages[ticket.stage-1];
      const result=Math.min(stage.cap,ticket.hp,ticket.mode==='raid'?ticket.raid:Math.max(0,Math.floor(damage)));
      const applied=Math.min(progress.hp,result);
      if(ticket.mode==='challenge')progress.best=Math.max(progress.best,result);
      progress.hp-=applied;
      const cleared=progress.hp===0;
      if(cleared){
        progress.cleared=ticket.stage;progress.stage++;progress.hp=stages[progress.stage-1]?.max||0;progress.best=0;
      }
      delete progress.pending;
      progress.last={id,applied,cleared,stage:ticket.stage};save();
      return {...progress.last,state:status()};
    }
    return {status,begin,finish};
  }

  return {stages,maxTries,art,raidDamage,local,profile};
})();
