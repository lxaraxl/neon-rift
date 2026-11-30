const ClanDesign = (() => {
  // Each emblem has a solid silhouette, inset facets and engraved highlights.
  const emblems={
    rift:['Разлом','M31 12 44 23l-2 13-12 12-13-11-1-12z','M30 16l-9 13 8 4-3 10 12-15-8-2 4-8z','M19 25l6-5m10 20 5-6'],
    comet:['Комета','M15 44l8-13-9 4 13-14 6-7 9 2 5 8-5 9-10 2-9 11 2-10z','M37 16l7 8-8 7-8-6z','M18 37l8-7m1 10 5-6m2-13 4-2'],
    flare:['Вспышка','M30 11l5 13 13 6-13 5-5 14-5-14-13-5 13-6z','M30 18l3 9 8 3-8 3-3 9-3-9-8-3 8-3z','M17 18l4 4m18 16 4 4m0-24-4 4M21 38l-4 4'],
    dragon:['Дракон','M14 44q1-10 10-16l-4-12 9 6 7-9 2 10 9 6-5 3 3 7-9-4-7 5 3 6z','M20 40l8-10 2-6 7 2-4 7-7 4-1 6z','M35 29l4 1M20 36l3-1m7 6 4 1'],
    moon:['Луна','M35 13a17 17 0 1 0 13 27 17 17 0 0 1-13-27z M41 16l2 5 5 2-5 2-2 5-2-5-5-2 5-2z','M25 19a14 14 0 0 0 12 23 14 14 0 0 1-12-23z','M19 31q-1 7 6 11m-4-18 2-2'],
    crown:['Корона','M13 22l9 6 8-13 8 13 9-6-6 20H19z','M30 24l5 7-5 6-5-6z M15 23l6 9-1 5z M45 23l-6 9 1 5z','M21 38h18M30 14v-2'],
    sword:['Клинок','M45 13l-3 13-14 13 4 5-3 3-6-6-6 7-4-4 7-6-5-6 3-3 5 4 13-15z','M42 17 26 36l-3-3 14-14z','M20 35l8 8m-12 2 5-5'],
    phoenix:['Феникс','M30 48l-8-12-8-4-4-12 12 7 5-3-3-7 10 2 3 6-2 3 15-8-4 12-8 4z','M30 43l-4-10-9-4 7 1 6-7 5 7 8-1-9 5z','M15 26l7 5m23-5-7 5m-7-10h2'],
    wolf:['Волк','M14 14l12 10h8l12-10-1 20-15 12-15-12z','M18 21l7 7-3 6-4-3z M42 21l-7 7 3 6 4-3z M25 37h10l-5 7z','M21 31l5 2m8 0 5-2m-11 8h4'],
    lotus:['Лотос','M30 46Q13 44 12 29q6 0 11 3-2-9 7-17 9 8 7 17 5-3 11-3-1 15-18 17z','M30 41q-8-8 0-20 8 12 0 20z M17 33q9 1 12 10-8-2-12-10z M43 33q-9 1-12 10 8-2 12-10z','M20 43q10 6 20 0'],
    eye:['Око','M11 30q19-22 38 0-19 22-38 0z','M30 22a8 8 0 1 1 0 16 8 8 0 1 1 0-16z','M14 30q16-16 32 0M30 25v3m0 4v3m-8-17 2-3m12 3 2-3'],
    mountain:['Вершина','M12 42 28 16l10 15 3-6 8 17z','M28 19l6 12-6-3-6 3z M41 29l4 7-6-2z','M16 40h29m-18-9-5 7m8-7 4 6']
  };
  const shapes={
    classic:['Щит','M10 9q20-7 40 0v22q0 14-20 23Q10 45 10 31z'],
    kite:['Капля','M9 14 30 5l21 9-5 18-16 24-16-24z'],
    round:['Круг','M30 5a25 25 0 1 1 0 50 25 25 0 1 1 0-50z'],
    diamond:['Ромб','M30 4 54 30 30 56 6 30z']
  };
  const colors={
    amethyst:['Аметист','#b176ef','#41216b'],sapphire:['Сапфир','#548df8','#1c347d'],
    jade:['Нефрит','#40cda9','#114d49'],ruby:['Рубин','#f36377','#701d38'],
    amber:['Янтарь','#ecaa53','#78451d'],ice:['Лёд','#9deeff','#236185'],
    rose:['Роза','#f191c6','#68235a'],obsidian:['Обсидиан','#8790b3','#242739']
  };
  const key=(options,value,defaultValue)=>Object.hasOwn(options,value)?value:defaultValue;
  function normalize(data={}){
    return {emblem:key(emblems,data.emblem,key(emblems,data.crest,'rift')),
      shape:key(shapes,data.shape,'classic'),color:key(colors,data.color,'amethyst')};
  }
  let serial=0;
  function badge(data){
    const {emblem,shape,color}=normalize(data);
    const [,top,bottom]=colors[color];
    const [,silhouette,facets,engraving]=emblems[emblem];
    const edge=shapes[shape][1],id='clan-metal-'+(++serial);
    const gradient=(name,stops)=>`<linearGradient id="${id}-${name}" x2="1" y2="1">${stops.map(([offset,fill])=>
      `<stop offset="${offset}" stop-color="${fill}"/>`).join('')}</linearGradient>`;
    return `<svg class="clan-badge" viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <defs>
        ${gradient('frame',[[0,'#fff1bf'],[.32,'#e2ac61'],[.55,'#74411f'],[.82,'#c17d3b'],[1,'#ffe29b']])}
        ${gradient('field',[[0,top],[.53,bottom],[1,'#140e24']])}
        ${gradient('symbol',[[0,'#fffdf1'],[.47,'#ffdc8a'],[1,'#cf8641']])}
        <clipPath id="${id}-clip"><path d="${edge}"/></clipPath>
      </defs>
      <path d="${edge}" fill="#2e1635" stroke="#251023" stroke-width="4" stroke-linejoin="round"/>
      <path d="${edge}" fill="url(#${id}-frame)" stroke="#ffe9b0" stroke-width=".75" stroke-linejoin="round"/>
      <g transform="translate(4.5 4.5) scale(.85)" clip-path="url(#${id}-clip)">
        <path d="${edge}" fill="url(#${id}-field)"/>
        <path d="M0 0h60L30 32z" fill="#fff" opacity=".12"/>
        <path d="M0 41 30 32l30 9-30 21z" fill="${top}" opacity=".28"/>
        <path d="${edge}" fill="none" stroke="#2c153b" stroke-width="2"/>
      </g>
      <g transform="translate(3.6 3.6) scale(.88)">
        <path d="${silhouette}" fill="#1b1028" stroke="#1b1028" stroke-width="3" stroke-linejoin="round" transform="translate(0 1.3)"/>
        <path d="${silhouette}" fill="url(#${id}-symbol)" stroke="#48263b" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="${facets}" fill="${top}" stroke="${bottom}" stroke-width=".6" stroke-linejoin="round"/>
        <path d="${engraving}" fill="none" stroke="#fff6d0" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <path d="M30 5l2.1 2.7L30 10l-2.1-2.3z M30 50l1.7 2-1.7 2-1.7-2z" fill="#fff2c4"/>
    </svg>`;
  }

  return {emblems,shapes,colors,normalize,badge};
})();
