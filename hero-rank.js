const HeroRank = (() => {
  const starter=4,summoned=5,max=15;
  const costs=[10,10,20,30,40,60,80,100,120,150,180];
  const caps=[80,100,155,180,205,230,250,265,280,290,295,300];
  const duplicateShards=10;
  const cost=rank=>costs[rank-starter]??null;
  const levelCap=rank=>caps[rank-starter]??caps[0];
  const steps=rank=>Math.max(0,rank-starter);

  function upgrade(hero,universal=0){
    const need=cost(hero.star);
    if(need===null)return null;
    const personal=Math.min(need,hero.shards||0);
    const wildcard=need-personal;
    const needsCopy=personal<duplicateShards;
    return {need,personal,wildcard,needsCopy,ready:!needsCopy&&wildcard<=universal};
  }

  function planLevels(hero,gold,exp,count,costAt){
    const ceiling=levelCap(hero.star);
    let steps=0,spentGold=0,spentExp=0;
    while(steps<count&&hero.lvl+steps<ceiling){
      const price=costAt(hero.lvl+steps);
      if(spentGold+price.gold>gold||spentExp+price.exp>exp)break;
      spentGold+=price.gold;spentExp+=price.exp;steps++;
    }
    return {steps,gold:spentGold,exp:spentExp,ceiling};
  }

  function badge(rank){
    const digits=rank>10;
    const tone=digits?'neon':rank>5?'red':'gold';
    const face=digits?'<span aria-hidden="true">'+'★'.repeat(rank-10)+'</span><strong aria-hidden="true">'+rank+'</strong>':
      '<span aria-hidden="true">'+'★'.repeat(rank>5?rank-5:rank)+'</span>';
    return `<span class="hero-rank ${tone}" data-rank="${rank}" role="img" aria-label="${rank} ${rank===4?'звезды':'звёзд'}">${face}</span>`;
  }

  return {starter,summoned,max,duplicateShards,cost,levelCap,steps,upgrade,planLevels,badge};
})();
