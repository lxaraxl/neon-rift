const ClanBosses = (() => {
  const maxTries=3;
  const stages=[
    {id:'forge',name:'Горн Пепельников',attack:'Раскол печати',el:'fire',color:'#ff9863',max:7200,cap:5400,atk:220,def:66,level:20,
      rule:'Две ближайшие цели · удар по меткам',items:{guildCoins:300,gold:30000}},
    {id:'hydra',name:'Гидра Осколков',attack:'Кристальный разряд',el:'storm',color:'#6cf4f1',max:18000,cap:13000,atk:440,def:100,level:38,
      rule:'До трёх целей · цепь разрядов',items:{guildCoins:450,gold:65000,cores:3}},
    {id:'regent',name:'Регент Пустоты',attack:'Разлом трона',el:'void',color:'#da93ff',max:36000,cap:24000,atk:740,def:145,level:60,
      rule:'Тыл противника · проклятие',items:{guildCoins:750,gold:120000,tickets:5}},
  ];
  const art=stage=>`art/clan-bosses/${stage.id}.webp`;
  const raidDamage=best=>best>0?Math.max(1,Math.floor(best*.75)):0;
  const utcDay=()=>new Date().toISOString().slice(0,10);
  const expired=ticket=>ticket.expires<=Date.now();

  function local(guild,name,save){
    const progress=guild.bossRun||={stage:1,hp:stages[0].max,attempts:0,day:utcDay(),best:0,cleared:0};
    function status(){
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

  return {stages,maxTries,art,raidDamage,local};
})();
