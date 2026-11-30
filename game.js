// ===== ICONS: hand-made game icons (SVG), no emoji =====
const ICON=(()=>{
  const G=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const defs=`<defs>${G('ig','#fff6c8','#ffb22e')}${G('is','#ffffff','#cfd8ff')}${G('ir','#ff8a9a','#d81f4a')}${G('ib','#9ff3ff','#2a8ae8')}${G('ip','#f0b8ff','#a04af0')}${G('igr','#c8ff9a','#2ab84a')}${G('iw','#e8b080','#8a5228')}${G('io','#ffe27a','#ff6a1a')}</defs>`;
  const O='stroke="#2a1606" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const P={
    post:`<path d="M3 6h18v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="url(#ip)" ${O}/><path d="M4 18l6-6h4l6 6M3 6l9 8 9-8z" fill="url(#ig)" ${O}/><path d="M12 10l2.8 2.8-2.8 3.2-2.8-3.2z" fill="url(#ir)" ${O}/><path d="M6 16h1m10 0h1" stroke="#fff8db" stroke-width="1.2"/>`,
    courierB:`<path d="M12 2l7 7-7 12-7-12z" fill="url(#ib)" ${O}/><path d="M7 12L2 9l2 7 4 2m9-6 5-3-2 7-4 2" fill="url(#ig)" ${O}/><path d="M12 5l3 5-3 5-3-5z" fill="#eaffff"/>`,
    profile:`<path d="M4 3h16v11l-8 8-8-8z" fill="url(#ip)" ${O}/><circle cx="12" cy="9" r="3" fill="url(#ig)" ${O}/><path d="M7 16c0-5 10-5 10 0l-5 4z" fill="url(#ig)" ${O}/>`,
    riftSpark:`<path d="M12 1l7 7-4 3 4 5-7 7-7-7 4-3-4-5z" fill="url(#ip)" ${O}/><path d="M12 4l2 5 4 1-4 2-2 7-2-6-4-2 4-2z" fill="#e4f9ff"/><path d="M21 4v4M19 6h4M3 16v4M1 18h4" stroke="#fff1b6" stroke-width="1.2" stroke-linecap="round"/>`,
    nestSeal:`<path d="M3 16c3 1 6 3 9 3s6-2 9-3l-2 4-7 2-7-2z" fill="url(#ig)" ${O}/><path d="M12 2l6 7-2 6-4 3-4-3-2-6z" fill="url(#ib)" ${O}/><path d="M12 6l1.5 3 3 .8-3 1.2L12 14l-1.5-3-3-1.2 3-.8z" fill="#fff"/><path d="M5 6l-2-2m16 2 2-2" stroke="#fff1b6" stroke-width="1.5" stroke-linecap="round"/>`,
    clanStandard:`<path d="M4 3h16v10l-2 4-6 5-6-5-2-4z" fill="url(#ip)" ${O}/><path d="M6 5h12v7l-2 4-4 3-4-3-2-4z" fill="none" stroke="#ffe5a0"/><path d="M12 6l1.4 3.5 3 1.5-3 1.4-1.4 3.6-1.4-3.6-3-1.4 3-1.5z" fill="#fff1b6"/>`,
    city:`<path d="M3 21V11l3-2v-3l2-2 2 2v3l2-1.5L14 9V6l2-2 2 2v3l3 2v10z" fill="url(#ib)" ${O}/><path d="M10 21v-4a2 2 0 0 1 4 0v4" fill="#2a1606"/><path d="M8 4l-1-2M16 4l1-2" ${O}/><rect x="5.5" y="13" width="2" height="2" fill="#fff6c8"/><rect x="16.5" y="13" width="2" height="2" fill="#fff6c8"/>`,
    battle:`<path d="M4 3l9 9-2 2L2 5V3z" fill="url(#is)" ${O}/><path d="M20 3l-9 9 2 2 9-9V3z" fill="url(#is)" ${O}/><path d="M6 15l3 3-3 3-3-3zM18 15l-3 3 3 3 3-3z" fill="url(#ig)" ${O}/><path d="M7 14l3 3M17 14l-3 3" ${O}/>`,
    camp:`<path d="M12 2c1 4 6 5 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 1 1 2 2 2 3 0-3 1-6 2-8z" fill="url(#io)" ${O}/><path d="M12 11c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#fff6c8"/><path d="M3 22l18-3M3 19l18 3" ${O} stroke-width="2.4"/><path d="M3 22l18-3M3 19l18 3" stroke="#a8642a" stroke-width="1.2"/>`,
    heroes:`<path d="M12 2C6 2 4 7 4 11v4l3 2v4h10v-4l3-2v-4c0-4-2-9-8-9z" fill="url(#is)" ${O}/><path d="M7 11h10v3l-2 2H9l-2-2z" fill="#2a1606"/><path d="M12 2v6" ${O}/><path d="M12 2c2-1 5 0 6 2" fill="none" stroke="#d81f4a" stroke-width="2.4" stroke-linecap="round"/><circle cx="10" cy="13" r="1" fill="#9ff3ff"/><circle cx="14" cy="13" r="1" fill="#9ff3ff"/>`,
    sprites:`<ellipse cx="12" cy="13.5" rx="7" ry="8.5" fill="url(#ip)" ${O}/><path d="M7 12l2.5 2 2.5-2.5 2.5 2.5 2.5-2" fill="none" ${O}/><circle cx="10" cy="9" r="1.4" fill="#fff"/><circle cx="14.5" cy="17" r="1" fill="#fff" opacity=".8"/><path d="M12 1l1 2.5L15.5 4 13 5l-1 2.5L11 5 8.5 4 11 3.5z" fill="url(#ig)" ${O} stroke-width="1"/>`,
    shop:`<path d="M5 8h14l-1 13H6z" fill="url(#iw)" ${O}/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" ${O} stroke-width="2"/><path d="M4 8h16v3H4z" fill="url(#ir)" ${O}/><circle cx="12" cy="15" r="2.6" fill="url(#ig)" ${O} stroke-width="1"/>`,
    assistant:`<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" fill="url(#ig)" ${O}/><path d="M19 2l.8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8z" fill="#fff" ${O} stroke-width="1"/><circle cx="12" cy="11" r="2" fill="#fff"/>`,
    quests:`<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5" fill="url(#iw)" ${O}/><path d="M3 5a2 2 0 0 1 4 0v2H3z" fill="#c8884a" ${O}/><path d="M9 8h7M9 11h7M9 14h5" stroke="#2a1606" stroke-width="1.6" stroke-linecap="round"/><path d="M14 17l1.5 1.5L19 15" fill="none" stroke="#2ab84a" stroke-width="2.2" stroke-linecap="round"/>`,
    login:`<rect x="3" y="5" width="18" height="16" rx="2.5" fill="#fffaf0" ${O}/><path d="M3 5h18v5H3z" fill="url(#ir)" ${O}/><path d="M8 3v4M16 3v4" ${O} stroke-width="2.2"/><path d="M12 12l1.2 2.4 2.6.4-1.9 1.8.5 2.6L12 18l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z" fill="url(#ig)" ${O} stroke-width="1"/>`,
    pass:`<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="url(#ip)" ${O}/><path d="M15 7v10" stroke="#2a1606" stroke-width="1.4" stroke-dasharray="1.6 1.6"/><path d="M8.5 9.5l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2L5.6 11.7l2-.3z" fill="url(#ig)" ${O} stroke-width=".9"/>`,
    sound:`<path d="M3 9h4l5-4v14l-5-4H3z" fill="url(#ig)" ${O}/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" ${O} stroke-width="2"/>`,
    mute:`<path d="M3 9h4l5-4v14l-5-4H3z" fill="url(#ig)" ${O}/><path d="M16 9l5 6M21 9l-5 6" ${O} stroke="#d81f4a" stroke-width="2.4"/>`,
    coin:`<circle cx="12" cy="12" r="9" fill="url(#ig)" ${O}/><circle cx="12" cy="12" r="6" fill="none" stroke="#c8781a" stroke-width="1.4"/><path d="M12 8v8M10 10h3.5a1.5 1.5 0 0 1 0 3H10" fill="none" stroke="#a8541a" stroke-width="1.6" stroke-linecap="round"/>`,
    gem:`<path d="M6 4h12l4 6-10 11L2 10z" fill="url(#ib)" ${O}/><path d="M2 10h20M8 4l4 6 4-6M12 10v11M8 4L6 10l6 11M16 4l2 6-6 11" fill="none" stroke="#1a4a8a" stroke-width="1"/><path d="M7 6l2 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
    ticket:`<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="url(#ir)" ${O}/><path d="M12 8.5l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z" fill="url(#ig)" ${O} stroke-width=".9"/>`,
    book:`<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z" fill="url(#ib)" ${O}/><path d="M20 4h-7a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z" fill="url(#ib)" ${O}/><path d="M6 8h4M6 11h4M14 8h4M14 11h4" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>`,
    crystal:`<path d="M12 2l6 6-6 14-6-14z" fill="url(#ib)" ${O}/><path d="M6 8h12M12 2l-2 6 2 14 2-14z" fill="none" stroke="#fff" stroke-width="1" opacity=".8"/>`,
    medal:`<path d="M7 2h4l1 6-3 1zM17 2h-4l-1 6 3 1z" fill="url(#ir)" ${O}/><circle cx="12" cy="15" r="6.5" fill="url(#ig)" ${O}/><path d="M12 11.5l1.1 2.3 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.6 2.4-.3z" fill="#fff6c8" stroke="#a8541a" stroke-width=".8"/>`,
    star:`<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z" fill="url(#ig)" ${O}/><path d="M12 6l1.6 3.6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`,
    shard:`<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z" fill="url(#ip)" ${O}/><circle cx="12" cy="12" r="3" fill="#fff6c8"/>`,
    bag:`<path d="M8 7V5a4 4 0 0 1 8 0v2" fill="none" ${O} stroke-width="2"/><path d="M4 8h16l-1.5 13h-13z" fill="url(#iw)" ${O}/><rect x="9" y="11" width="6" height="4" rx="1" fill="url(#ig)" ${O}/>`,
    gift:`<rect x="3" y="9" width="18" height="12" rx="1.5" fill="url(#ir)" ${O}/><rect x="2" y="7" width="20" height="4" rx="1" fill="url(#ir)" ${O}/><path d="M10.5 7h3v14h-3z" fill="url(#ig)" ${O}/><path d="M12 7C10 3 6 3 6.5 5.5S11 7 12 7c1 0 5-.5 5.5-1.5S14 3 12 7z" fill="url(#ig)" ${O}/>`,
    free:`<rect x="3" y="9" width="18" height="12" rx="1.5" fill="url(#igr)" ${O}/><rect x="2" y="7" width="20" height="4" rx="1" fill="url(#igr)" ${O}/><path d="M10.5 7h3v14h-3z" fill="url(#ig)" ${O}/><path d="M12 7C10 3 6 3 6.5 5.5S11 7 12 7c1 0 5-.5 5.5-1.5S14 3 12 7z" fill="url(#ig)" ${O}/>`,
    trophy:`<path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="url(#ig)" ${O}/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" fill="none" ${O} stroke-width="1.8"/><path d="M10 13h4l1 4H9z" fill="url(#ig)" ${O}/><rect x="7" y="17" width="10" height="4" rx="1" fill="url(#iw)" ${O}/><path d="M10 5v3" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`,
    dragon:`<path d="M4 20c0-6 3-10 8-11l-2-5 4 3 3-4v5c3 1 5 4 5 7l-3-1-1 3-3-2-2 3-2-3-3 2z" fill="url(#ir)" ${O}/><circle cx="15" cy="10" r="1.2" fill="#fff6c8"/>`,
    portal:`<ellipse cx="12" cy="12" rx="8" ry="10" fill="url(#ip)" ${O}/><ellipse cx="12" cy="12" rx="5" ry="7" fill="#2a0a5a"/><path d="M12 7c2 2 2 8 0 10M10 9c-1 2 0 5 1 6" fill="none" stroke="#f0b8ff" stroke-width="1.4" stroke-linecap="round"/>`,
    lock:`<path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" ${O} stroke-width="2.2"/><rect x="5" y="10" width="14" height="11" rx="2" fill="url(#ig)" ${O}/><circle cx="12" cy="15" r="1.6" fill="#2a1606"/>`,
    check:`<circle cx="12" cy="12" r="9.5" fill="url(#igr)" ${O}/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    crown:`<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="url(#ig)" ${O}/><circle cx="12" cy="14" r="1.6" fill="url(#ir)"/><circle cx="7.5" cy="15" r="1.1" fill="url(#ib)"/><circle cx="16.5" cy="15" r="1.1" fill="url(#ib)"/>`,
    sword:`<path d="M19 2l3 0 0 3-11 11-3-3z" fill="url(#is)" ${O}/><path d="M7 12l5 5-2 2-1.5-1.5L5 21l-2-2 3.5-3.5L5 14z" fill="url(#ig)" ${O}/>`,
    fire:`<path d="M12 2c1 4 6 5 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 1 1 2 2 2 3 0-3 1-6 2-8z" fill="url(#io)" ${O}/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#fff6c8"/>`,
    bolt:`<path d="M14 2L4 14h7l-2 8 11-13h-7z" fill="url(#ib)" ${O}/><path d="M12 5l-3 5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`,
    vortex:`<circle cx="12" cy="12" r="9.5" fill="url(#ip)" ${O}/><path d="M12 12a2 2 0 1 1 2 2 4 4 0 1 1-4-4 6 6 0 1 1 6 6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`,
    light:`<circle cx="12" cy="12" r="5" fill="url(#ig)" ${O}/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" ${O} stroke="#e8961a" stroke-width="2"/>`,
    shield:`<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="url(#ib)" ${O}/><path d="M12 5v14M7 9h10" stroke="#fff" stroke-width="1.4" opacity=".8"/>`,
    orb:`<circle cx="12" cy="11" r="7.5" fill="url(#ip)" ${O}/><circle cx="9.5" cy="8.5" r="2" fill="#fff" opacity=".9"/><path d="M6 20h12l-2-3H8z" fill="url(#iw)" ${O}/>`,
    target:`<circle cx="12" cy="12" r="9.5" fill="#fff" ${O}/><circle cx="12" cy="12" r="6.5" fill="url(#ir)" ${O}/><circle cx="12" cy="12" r="3" fill="#fff" ${O}/><circle cx="12" cy="12" r="1" fill="#d81f4a"/>`,
    heal:`<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="url(#igr)" ${O}/><path d="M10.5 5v5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`,
    heart:`<path d="M12 21L3.5 12.5a5 5 0 0 1 8.5-6 5 5 0 0 1 8.5 6z" fill="url(#ir)" ${O}/><path d="M7 9a2 2 0 0 1 2-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
    drop:`<path d="M12 2c3 5 7 9 7 13a7 7 0 0 1-14 0c0-4 4-8 7-13z" fill="url(#ir)" ${O}/><path d="M9 14a3 3 0 0 0 2 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
    disk:`<rect x="3" y="3" width="18" height="18" rx="2" fill="url(#ib)" ${O}/><rect x="7" y="3" width="10" height="6" fill="#fffaf0" ${O}/><rect x="6" y="13" width="12" height="8" fill="#2a1606"/>`,
    wind:`<path d="M3 8h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 18h7" fill="none" ${O} stroke="#2a8ae8" stroke-width="2.4"/>`,
    thorns:`<path d="M12 2l2 6 6-2-4 5 5 4-6 1 1 6-4-4-4 4 1-6-6-1 5-4-4-5 6 2z" fill="url(#igr)" ${O}/>`,
    armor:`<path d="M6 3l3 2h6l3-2 3 4-3 3v11H6V10L3 7z" fill="url(#is)" ${O}/><path d="M12 5v16" stroke="#2a1606" stroke-width="1.2"/>`,
    helmet:`<path d="M4 15a8 8 0 0 1 16 0v3H4z" fill="url(#is)" ${O}/><path d="M12 3v12M9 18v3M15 18v3" ${O}/>`,
    boot:`<path d="M7 2h7v10l6 3v5H4v-5l3-2z" fill="url(#iw)" ${O}/><path d="M4 17h16" ${O}/>`,
    stun:`<path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z" fill="url(#ig)" ${O}/>`,
    broken:`<path d="M12 21L3.5 12.5a5 5 0 0 1 8.5-6 5 5 0 0 1 8.5 6z" fill="url(#ir)" ${O}/><path d="M12 6.5l-2 4 3 2-2 4" fill="none" stroke="#2a1606" stroke-width="1.8"/>`,
    up:`<path d="M12 2l8 9h-5v11H9V11H4z" fill="url(#io)" ${O}/>`,
    down:`<path d="M12 22l8-9h-5V2H9v11H4z" fill="url(#ib)" ${O}/>`,
    skip:`<path d="M3 5l8 7-8 7zM11 5l8 7-8 7z" fill="url(#ig)" ${O}/><path d="M20 5v14" ${O} stroke-width="2.4"/>`,
    card:`<rect x="2" y="5" width="20" height="14" rx="2" fill="url(#ib)" ${O}/><path d="M2 9h20" stroke="#2a1606" stroke-width="2.4"/><rect x="5" y="13" width="6" height="2.5" rx="1" fill="url(#ig)"/>`,
    arena:`<ellipse cx="12" cy="15" rx="10" ry="6" fill="url(#iw)" ${O}/><ellipse cx="12" cy="14" rx="6" ry="3" fill="url(#ig)" ${O}/><path d="M4 12V7M8 10V5M16 10V5M20 12V7" ${O} stroke-width="2"/>`,
    refresh:`<path d="M20 11a8 8 0 0 0-14-5L4 8M4 13a8 8 0 0 0 14 5l2-2" fill="none" ${O} stroke="#2a8ae8" stroke-width="2.6"/><path d="M3 3v6h6M21 21v-6h-6" fill="none" ${O} stroke-width="2"/>`,
    cat:`<path d="M4 4l4 4h8l4-4v10a8 7 0 0 1-16 0z" fill="url(#io)" ${O}/><circle cx="9" cy="13" r="1.3" fill="#2a1606"/><circle cx="15" cy="13" r="1.3" fill="#2a1606"/><path d="M11 16h2l-1 1z" fill="#d81f4a"/>`,
    user:`<circle cx="12" cy="8" r="4.5" fill="url(#is)" ${O}/><path d="M3 22a9 7 0 0 1 18 0z" fill="url(#ib)" ${O}/>`,
    demon:`<path d="M4 3l3 5h10l3-5v9a8 8 0 0 1-16 0z" fill="url(#ir)" ${O}/><path d="M8 12l3 1M16 12l-3 1M9 17h6" ${O}/>`,
    hole:`<path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" fill="url(#ip)" ${O}/><path d="M9 6c6-3 11 3 8 7-2 4-7 5-9 2-2-3 0-6 3-6s4 3 1 4" fill="none" stroke="#e3f9ff" stroke-width="1.6" stroke-linecap="round"/>`,
    sun:`<circle cx="12" cy="12" r="5" fill="url(#ig)" ${O}/><path d="M12 1v4M12 19v4M1 12h4M19 12h4" ${O} stroke="#e8961a" stroke-width="2"/>`,
  };
  const IMGI={coin:'art/icons/res_credits.png',gem:'art/icons/res_gems.png',book:'art/icons/res_exp.png',ticket:'art/icons/res_ticket.png',crystal:'art/icons/res_core.png',shard:'art/icons/res_ur_shard.png',heart:'art/icons/res_friend.png',awaken:'art/icons/res_awaken.png',medal:'art/icons/res_token_guild.png',trophy:'art/icons/res_token_arena.png',crown:'art/icons/res_vip.png',dust:'art/icons/res_rift_dust.png',courier:'art/icons/res_token_courier.png',courierB:'art/icons/side_courier.png',forgeB:'art/icons/side_forge.png',mail:'art/icons/side_mail.png',friends:'art/icons/side_friends.png',cal:'art/icons/side_cal.png',market:'art/icons/side_market.png',gearBox:'art/icons/gear_box.png',giftBox:'art/icons/gift_box.png',heroChoice:'art/icons/hero_choice.png',signal:'art/icons/res_signal.png',energy:'art/icons/res_energy.png',forge:'art/icons/res_forge.png',creditsBig:'art/icons/res_credits_big.png',gemsPack:'art/icons/res_gems_pack.png',gemsChest:'art/icons/res_gems_chest.png',ticketPremium:'art/icons/res_ticket_premium.png',heroShard:'art/icons/res_hero_shard.png',mythCore:'art/icons/res_myth_core.png',city:'art/icons/nav_city.png',battle:'art/icons/nav_battle.png',camp:'art/icons/nav_camp.png',heroes:'art/icons/nav_heroes.png',sprites:'art/icons/nav_sprites.png',shop:'art/icons/nav_shop.png',quests:'art/icons/side_quests.png',assistant:'art/icons/side_assistant.png',login:'art/icons/side_login.png',pass:'art/icons/side_pass.png',portal:'art/icons/side_new.png',sound:'art/icons/side_sound.png'};
  IMGI.navBattle=IMGI.battle;
  const painted={fire:'element-fire',bolt:'element-storm',vortex:'element-void',light:'element-light',sun:'element-light',
    wind:'buff-spd',thorns:'buff-thorns',target:'buff-crit',drop:'buff-leech',heal:'buff-heal',disk:'buff-revive',
    portal:'rift-portal',hole:'rift-portal',riftKey:'rift-key',
    sword:'sword',shield:'shield',life:'life',star:'star',lock:'lock',bag:'bag',settings:'settings',sound:'sound',
    battle:'battle',helmet:'helmet',rifts:'codex',refresh:'refresh',demon:'boss',compass:'compass',check:'check',skip:'skip'};
  for(const [name,asset] of Object.entries(painted))IMGI[name]=`art/icons/crest/${asset}.webp`;
  let serial=0;
  const aliases={courier:'courierB',forgeB:'sword',gearBox:'bag',giftBox:'gift',market:'shop',
    navBattle:'battle',cal:'login',mail:'gift',friends:'user',heroChoice:'heroes',signal:'vortex',
    energy:'bolt',forge:'sword',creditsBig:'coin',gemsPack:'gem',gemsChest:'gem',ticketPremium:'ticket',
    heroShard:'shard',mythCore:'crystal',awaken:'light',dust:'shard',settings:'shield',rifts:'book',
    refresh:'vortex',compass:'target',riftKey:'crystal',arena:'battle',demon:'dragon'};
  const svg=(n,cls='',inline=false)=>{
    if(!inline&&IMGI[n])return `<img class="ico ${cls}" src="${IMGI[n]}" data-icon="${n}" alt="" draggable="false">`;
    const salt='icon-'+(++serial)+'-';
    const body=(defs+(P[n]||P[aliases[n]]||P.riftSpark)).replace(/((?:id="|url\(#))([a-z][a-z0-9]*)/g,'$1'+salt+'$2');
    return `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  };
  if(typeof document!=='undefined')document.addEventListener('error',event=>{
    const image=event.target;
    if(image instanceof HTMLImageElement&&image.dataset.icon){
      image.outerHTML=svg(image.dataset.icon,image.className.replace(/^ico\s*/,''),true);
    }
  },true);
  return{svg};
})();
// ===== ART v2: vector anime-chibi characters (SVG) =====
const ART = (() => {
  function hexToRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]}
  function rgbToHex(r,g,b){return'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')}
  function shade(h,a){const[r,g,b]=hexToRgb(h);if(a>=0)return rgbToHex(r+(255-r)*a,g+(255-g)*a,b+(255-b)*a);return rgbToHex(r*(1+a),g*(1+a),b*(1+a))}
  const OL='#1b1030';
  const lg=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg=(id,stops,cx=.4,cy=.35)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const GLOW=`<filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="gl2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="#000" flood-opacity=".35"/></filter>`;
  const S=(w,h,defs,body,W=w*2,H=h*2)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${w} ${h}"><defs>${GLOW}${defs}</defs>${body}</svg>`;
  const st=(w=3)=>`stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  function eye(cx,cy,col,flip){const dk=shade(col,-.6),lt=shade(col,.45);const f=flip?-1:1;
    return`<ellipse cx="${cx}" cy="${cy+1}" rx="11.5" ry="13.5" fill="#fff"/>
    <ellipse cx="${cx}" cy="${cy+2}" rx="10" ry="12.5" fill="url(#iris)"/>
    <ellipse cx="${cx}" cy="${cy+3}" rx="4.6" ry="6.5" fill="${dk}"/>
    <path d="M${cx-13*f} ${cy-7} Q${cx} ${cy-18} ${cx+13*f} ${cy-9}" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
    <path d="M${cx+12*f} ${cy-9} l${5*f} -3" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${cx-4*f}" cy="${cy-4}" r="4.2" fill="#fff"/><circle cx="${cx+4*f}" cy="${cy+7}" r="2" fill="#fff" opacity=".85"/>
    <path d="M${cx-8} ${cy+12} Q${cx} ${cy+15} ${cx+8} ${cy+12}" stroke="${lt}" stroke-width="2" fill="none" opacity=".7"/>`}

  // ---------- HERO ----------
  function hero(def){
    const L=def.look,ex=L.extra||[],robe=def.cls==='mage'||def.cls==='sup';
    const skin=L.skin,sk2=shade(skin,-.12),hair=L.hair,out=L.out,acc=L.acc,eyeC=L.eye||'#3ad1ff';
    const defs=lg('hair',[shade(hair,.35),hair,shade(hair,-.35)])+lg('out',[shade(out,.25),out,shade(out,-.35)],1,1)+lg('acc',[shade(acc,.4),acc,shade(acc,-.3)])+
      rg('skin',[shade(skin,.15),skin,sk2],.45,.3)+lg('iris',[shade(eyeC,-.55),eyeC,shade(eyeC,.55)])+lg('metal',['#ffffff','#d8e2ff','#8a96c0'],1,1)+
      lg('boot',['#4a3a60','#241a36'])+`<clipPath id="fc"><path d="M48 82 C48 38 152 38 152 82 C152 114 132 138 100 142 C68 138 48 114 48 82 Z"/></clipPath><clipPath id="tc"><path d="M70 142 Q100 134 130 142 L136 194 Q100 202 64 194 Z"/></clipPath><clipPath id="rc"><path d="M66 172 L134 172 L154 238 Q100 252 46 238 Z"/></clipPath>`+rg('aura',[acc+'aa',acc+'00'],.5,.5)+lg('wing',[L.wing||'#ffffff',shade(L.wing||'#e8f0ff',-.2)]);
    let b='';

    // wings
    if(ex.includes('wings'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M118 160 C150 120 190 110 196 92 C200 130 186 150 176 160 C188 162 190 176 178 186 C166 190 150 186 130 178 Z" fill="url(#wing)" ${st(2.5)}/><path d="M140 150 C160 140 176 130 188 110 M138 166 C158 162 172 158 182 150" stroke="${shade(L.wing||'#fff',-.3)}" stroke-width="2" fill="none"/></g>`});
    if(ex.includes('dwings'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M120 158 L150 104 L196 88 L184 120 L196 132 L176 142 L184 160 L160 160 L150 176 Z" fill="#2a1240" ${st(2.5)}/><path d="M150 106 L162 160 M168 98 L176 140" stroke="#7a2a9a" stroke-width="2"/></g>`});
    // back hair
    if(L.hs===1)b+=`<path d="M46 82 C28 140 34 196 58 224 L76 208 L92 226 L108 208 L124 226 L142 208 C166 196 172 140 154 82 Z" fill="url(#hair)" ${st()}/>`;
    if(L.hs===2)[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M52 62 C20 70 10 130 18 176 C22 200 34 214 40 222 C40 200 46 170 44 150 C54 120 60 96 66 78 Z" fill="url(#hair)" ${st()}/><circle cx="56" cy="66" r="7" fill="url(#acc)" ${st(2)}/></g>`});
    if(L.hs!==3)b+=`<path d="M40 96 C34 36 166 36 160 96 L162 132 C150 118 50 118 38 132 Z" fill="${shade(hair,-.25)}" ${st()}/>`;
    if(ex.includes('tail'))b+=`<path d="M128 214 C160 214 176 196 172 168 C170 156 160 152 156 160" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M128 214 C160 214 176 196 172 168 C170 156 160 152 156 160" fill="none" stroke="url(#hair)" stroke-width="8" stroke-linecap="round"/>`;
    // cape
    if(def.cls==='war'&&!ex.includes('dwings'))b+=`<path d="M70 146 C56 180 52 220 46 240 Q100 230 154 240 C148 220 144 180 130 146 Z" fill="${shade(acc,-.45)}" ${st()}/>`;
    // legs & boots
    if(!robe){b+=`<rect x="78" y="190" width="19" height="42" rx="8" fill="${shade(out,-.55)}" ${st()}/><rect x="103" y="190" width="19" height="42" rx="8" fill="${shade(out,-.6)}" ${st()}/>`}
    b+=`<path d="M74 228 h24 v14 q0 8 -8 8 h-18 q-6 0 -4 -8 Z" fill="url(#boot)" ${st()}/><path d="M102 228 h24 l4 14 q2 8 -6 8 h-16 q-6 0 -6 -6 Z" fill="url(#boot)" ${st()}/><path d="M76 234 h20 M104 234 h20" stroke="${acc}" stroke-width="2.5"/>`;
    if(robe)b+=`<path d="M66 172 L134 172 L154 238 Q100 252 46 238 Z" fill="url(#out)" ${st()}/><path d="M50 230 Q100 244 150 230 L153 237 Q100 251 47 237 Z" fill="url(#acc)"/><path d="M100 176 L100 244" stroke="${shade(out,-.4)}" stroke-width="2"/><g clip-path="url(#rc)"><path d="M112 170 L160 170 L160 250 L124 250 Q126 210 112 170 Z" fill="#000" opacity=".22"/><path d="M78 180 L70 244 M122 180 L130 244" stroke="#000" stroke-width="2" opacity=".18"/></g>`;
    // torso
    b+=`<path d="M70 142 Q100 134 130 142 L136 194 Q100 202 64 194 Z" fill="url(#out)" ${st()}/><g clip-path="url(#tc)"><path d="M108 130 L140 130 L140 205 L114 205 Q120 170 108 130 Z" fill="#000" opacity=".22"/><path d="M60 150 Q100 160 140 150 L140 158 Q100 168 60 158 Z" fill="#000" opacity=".12"/></g>`;
    if(ex.includes('scarf'))b+=`<path d="M70 138 Q100 152 130 138 L132 150 Q100 166 68 150 Z" fill="url(#acc)" ${st(2.5)}/><path d="M118 150 L128 186 L114 182 L110 152 Z" fill="url(#acc)" ${st(2.5)}/>`;
    b+=`<path d="M84 140 L100 162 L116 140" fill="none" stroke="url(#acc)" stroke-width="5" stroke-linejoin="round"/><path d="M66 184 Q100 192 134 184 L135 193 Q100 201 65 193 Z" fill="${shade(acc,-.35)}"/><rect x="94" y="183" width="12" height="11" rx="2" fill="url(#acc)" filter="url(#gl)" ${st(1.5)}/>`;
    b+=`<path d="M100 166 l5 7 -5 7 -5 -7 Z" fill="${acc}" filter="url(#gl)"/>`;
    // arms
    const arm=(x1,y1,x2,y2,c)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`;
    b+=arm(72,150,58,186,out)+arm(128,150,142,186,shade(out,-.2));
    b+=`<circle cx="56" cy="190" r="8.5" fill="${skin}" ${st(2.5)}/><circle cx="144" cy="190" r="8.5" fill="${sk2}" ${st(2.5)}/>`;
    if(def.cls==='war'||def.cls==='tank')b+=`<ellipse cx="70" cy="146" rx="15" ry="10" fill="url(#metal)" ${st(2.5)}/><ellipse cx="130" cy="146" rx="15" ry="10" fill="url(#metal)" ${st(2.5)}/><circle cx="70" cy="146" r="3" fill="${acc}"/><circle cx="130" cy="146" r="3" fill="${acc}"/>`;
    // neck + head
    b+=`<rect x="91" y="126" width="18" height="18" rx="6" fill="${sk2}"/>`;
    b+=`<path d="M48 82 C48 38 152 38 152 82 C152 114 132 138 100 142 C68 138 48 114 48 82 Z" fill="url(#skin)" ${st()}/>`;
    b+=`<g clip-path="url(#fc)"><path d="M44 94 C36 26 164 26 156 94 Q150 82 146 72 Q143 92 136 98 Q132 80 124 68 Q120 88 112 92 Q108 74 100 66 Q94 88 86 94 Q82 76 76 70 Q72 90 62 98 Q60 82 56 74 Q50 86 44 94 Z" transform="translate(0 9)" fill="${shade(skin,-.35)}" opacity=".45"/><path d="M128 60 Q152 90 136 140 L160 140 L160 60 Z" fill="${shade(skin,-.3)}" opacity=".25"/></g>`;
    b+=`<ellipse cx="70" cy="116" rx="9" ry="5" fill="#ff6a8a" opacity=".35"/><ellipse cx="130" cy="116" rx="9" ry="5" fill="#ff6a8a" opacity=".35"/>`;
    if(!ex.includes('visor'))b+=eye(77,98,eyeC,false)+eye(123,98,eyeC,true);
    b+=`<path d="M64 74 Q76 69 86 73 M114 73 Q124 69 136 74" stroke="${shade(hair,-.5)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    b+=ex.includes('scar')?`<path d="M94 124 Q100 128 106 123" stroke="#7a2a3a" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M128 84 L136 110 M132 86 l-6 4 M134 96 l-6 4" stroke="#b03048" stroke-width="2"/>`:`<path d="M95 123 Q100 128 105 123" stroke="#7a2a3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    // front hair
    if(L.hs!==3){
      b+=`<path d="M44 94 C36 26 164 26 156 94 Q150 82 146 72 Q143 92 136 98 Q132 80 124 68 Q120 88 112 92 Q108 74 100 66 Q94 88 86 94 Q82 76 76 70 Q72 90 62 98 Q60 82 56 74 Q50 86 44 94 Z" fill="url(#hair)" ${st()}/>`;
      b+=`<path d="M48 80 C40 100 42 124 50 140 C54 122 54 104 58 88 Z" fill="url(#hair)" ${st(2.5)}/><path d="M152 80 C160 100 158 124 150 140 C146 122 146 104 142 88 Z" fill="url(#hair)" ${st(2.5)}/>`;
      b+=`<path d="M66 48 Q100 30 136 48" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/><path d="M72 44 Q76 40 82 42 M118 42 Q124 40 128 44" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/><path d="M100 40 Q96 56 100 66 M80 46 Q74 60 76 70 M122 46 Q128 60 124 68 M62 60 Q56 74 56 74 M140 60 Q146 72 146 72" stroke="${shade(hair,-.45)}" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`;
      if(L.hs===0)b+=`<path d="M60 44 L52 22 L74 38 L80 14 L94 34 L108 10 L114 34 L132 18 L132 40 L150 34 L140 52" fill="url(#hair)" ${st()}/>`;
    } else {
      const hc=L.hood||out;
      b+=`<path d="M36 112 C26 30 174 30 164 112 C162 96 156 80 150 72 Q100 56 50 72 C44 80 38 96 36 112 Z" fill="${hc}" ${st()}/><path d="M58 72 Q100 58 142 72 Q136 86 124 84 Q116 72 104 80 Q96 70 86 82 Q74 72 64 86 Z" fill="url(#hair)" ${st(2.5)}/><path d="M60 46 Q100 30 140 46" stroke="#fff" stroke-width="4" fill="none" opacity=".25"/>`;
    }
    if(ex.includes('visor'))b+=`<rect x="54" y="86" width="92" height="24" rx="12" fill="url(#acc)" opacity=".95" filter="url(#gl)" ${st(2.5)}/><path d="M62 92 H96" stroke="#fff" stroke-width="3" opacity=".8" stroke-linecap="round"/><rect x="66" y="96" width="68" height="4" rx="2" fill="#fff" opacity=".5"/>`;
    if(ex.includes('ears'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M54 58 L50 18 L84 42 Z" fill="url(#hair)" ${st()}/><path d="M57 50 L55 28 L74 42 Z" fill="#ff9ab8"/></g>`});
    if(ex.includes('horns'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M62 50 C48 36 44 20 52 6 C56 22 66 32 76 42 Z" fill="${L.horn||'#e8dcff'}" ${st(2.5)}/></g>`});
    if(ex.includes('hat'))b+=`<path d="M30 70 Q100 44 170 70 Q170 82 100 78 Q30 82 30 70 Z" fill="${shade(out,-.2)}" ${st()}/><path d="M60 66 L96 2 Q104 -2 108 8 L140 64 Q100 54 60 66 Z" fill="url(#out)" ${st()}/><path d="M62 62 Q100 52 138 62 L136 54 Q100 44 64 54 Z" fill="url(#acc)"/><circle cx="104" cy="6" r="5" fill="${acc}" filter="url(#gl)"/>`;
    if(ex.includes('phones'))b+=`<path d="M46 88 C40 22 160 22 154 88" fill="none" stroke="${OL}" stroke-width="10"/><path d="M46 88 C40 22 160 22 154 88" fill="none" stroke="#3a3a5a" stroke-width="5"/><rect x="34" y="76" width="18" height="30" rx="8" fill="url(#acc)" ${st(2.5)}/><rect x="148" y="76" width="18" height="30" rx="8" fill="url(#acc)" ${st(2.5)}/><circle cx="43" cy="91" r="4" fill="#fff" filter="url(#gl)"/><circle cx="157" cy="91" r="4" fill="#fff" filter="url(#gl)"/>`;
    if(ex.includes('ribbon'))b+=`<path d="M130 40 L152 26 L150 50 Z M130 40 L148 58 L124 56 Z" fill="url(#acc)" ${st(2.5)}/><circle cx="132" cy="44" r="5" fill="${shade(acc,-.3)}" ${st(2)}/>`;
    if(ex.includes('halo'))b+=`<ellipse cx="100" cy="20" rx="34" ry="8" fill="none" stroke="#ffe66b" stroke-width="5" filter="url(#gl)"/><ellipse cx="100" cy="20" rx="34" ry="8" fill="none" stroke="#fff" stroke-width="1.5"/>`;
    if(ex.includes('crown'))b+=`<path d="M70 42 L74 18 L88 32 L100 12 L112 32 L126 18 L130 42 Z" fill="#ffd34a" ${st(2.5)}/><circle cx="100" cy="30" r="4.5" fill="#ff3d8a" filter="url(#gl)"/>`;
    // weapon
    const w=def.weapon||({war:'sword',mage:'staff',tank:'shield',sup:'book',arch:'gun'})[def.cls];
    if(w==='sword')b+=`<g transform="rotate(14 144 190)"><path d="M140 186 L142 62 L150 50 L156 62 L154 186 Z" fill="url(#metal)" ${st(2.5)}/><path d="M149 60 L149 180" stroke="${acc}" stroke-width="2.5" filter="url(#gl)"/><rect x="128" y="184" width="40" height="9" rx="4" fill="url(#acc)" ${st(2.5)}/><rect x="143" y="192" width="10" height="20" rx="3" fill="#5a3424" ${st(2)}/></g>`;
    if(w==='blade2')b+=`<g transform="rotate(10 144 190)"><path d="M141 188 C134 140 140 90 160 42 C158 92 156 140 155 188 Z" fill="${acc}" filter="url(#gl)" ${st(2.5)}/><path d="M146 180 C142 140 146 96 156 58" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><rect x="132" y="186" width="32" height="8" rx="3" fill="#222" ${st(2)}/><rect x="143" y="193" width="10" height="20" rx="3" fill="#333" ${st(2)}/></g>`;
    if(w==='staff')b+=`<path d="M150 246 L162 70" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M150 246 L162 70" stroke="#8a5a34" stroke-width="5.5" stroke-linecap="round"/><circle cx="164" cy="56" r="22" fill="url(#aura)" filter="url(#gl2)"/><path d="M150 72 C146 48 182 40 178 70" stroke="url(#acc)" stroke-width="5" fill="none" ${''}/><circle cx="164" cy="56" r="12" fill="url(#acc)" filter="url(#gl)" ${st(2.5)}/><circle cx="160" cy="51" r="4" fill="#fff"/>`;
    if(w==='book')b+=`<g transform="rotate(-12 158 186)"><rect x="140" y="168" width="40" height="32" rx="4" fill="url(#acc)" ${st(2.5)}/><rect x="146" y="172" width="30" height="24" rx="2" fill="#fff6e6"/><path d="M161 172 V196" stroke="${shade(acc,-.4)}" stroke-width="2"/><path d="M150 180 h8 M150 186 h8 M164 180 h8 M164 186 h8" stroke="#c8b8a8" stroke-width="1.5"/></g><circle cx="172" cy="140" r="10" fill="${acc}" filter="url(#gl)"/><circle cx="172" cy="140" r="4" fill="#fff"/>`;
    if(w==='gun')b+=`<g transform="rotate(-8 150 190)"><rect x="112" y="178" width="84" height="18" rx="7" fill="#2e3350" ${st(2.5)}/><rect x="150" y="172" width="28" height="8" rx="3" fill="#3e4568" ${st(2)}/><rect x="122" y="194" width="12" height="18" rx="3" fill="#252a40" ${st(2)}/><path d="M118 186 H186" stroke="${acc}" stroke-width="3" filter="url(#gl)"/><circle cx="198" cy="187" r="6" fill="${acc}" filter="url(#gl)"/></g>`;
    if(w==='shield')b+=`<path d="M26 150 Q52 140 80 150 L78 196 Q66 222 52 232 Q38 222 28 196 Z" fill="url(#metal)" ${st(3)}/><path d="M34 156 Q52 149 72 156 L71 194 Q62 214 52 222 Q42 214 35 194 Z" fill="url(#acc)"/><path d="M52 164 l9 16 -9 16 -9 -16 Z" fill="#fff" filter="url(#gl)" opacity=".9"/>`+
      `<g transform="rotate(14 144 190)"><path d="M142 186 L144 110 L150 100 L156 110 L154 186 Z" fill="url(#metal)" ${st(2.5)}/><rect x="132" y="184" width="32" height="8" rx="3" fill="url(#acc)" ${st(2)}/></g>`;
    return S(200,260,defs,b);
  }


  // ---------- HERO (back view, for player's team in battle) ----------
  function heroBack(def){
    const L=def.look,ex=L.extra||[],robe=def.cls==='mage'||def.cls==='sup';
    const skin=L.skin,sk2=shade(skin,-.12),hair=L.hair,out=L.out,acc=L.acc;
    const defs=lg('hair',[shade(hair,.3),hair,shade(hair,-.4)])+lg('out',[shade(out,.15),out,shade(out,-.4)],1,1)+lg('acc',[shade(acc,.4),acc,shade(acc,-.3)])+lg('metal',['#ffffff','#d8e2ff','#8a96c0'],1,1)+lg('boot',['#4a3a60','#241a36'])+rg('aura',[acc+'aa',acc+'00'],.5,.5)+lg('wing',[L.wing||'#ffffff',shade(L.wing||'#e8f0ff',-.2)]);
    let b='';
    const w=def.weapon||({war:'sword',mage:'staff',tank:'shield',sup:'book',arch:'gun'})[def.cls];
    // weapon held up-forward (behind body from this view), on the left side
    if(w==='sword')b+=`<g transform="rotate(-18 56 186)"><path d="M50 186 L52 52 L58 40 L64 52 L62 186 Z" fill="url(#metal)" ${st(2.5)}/><path d="M57 50 L57 180" stroke="${acc}" stroke-width="2.5" filter="url(#gl)"/><rect x="38" y="184" width="40" height="9" rx="4" fill="url(#acc)" ${st(2.5)}/></g>`;
    if(w==='blade2')b+=`<g transform="rotate(-14 56 186)"><path d="M50 188 C44 140 50 90 70 40 C68 92 66 140 64 188 Z" fill="${acc}" filter="url(#gl)" ${st(2.5)}/><rect x="40" y="186" width="32" height="8" rx="3" fill="#222" ${st(2)}/></g>`;
    if(w==='staff')b+=`<path d="M50 246 L40 60" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M50 246 L40 60" stroke="#8a5a34" stroke-width="5.5" stroke-linecap="round"/><circle cx="38" cy="46" r="22" fill="url(#aura)" filter="url(#gl2)"/><circle cx="38" cy="46" r="12" fill="url(#acc)" filter="url(#gl)" ${st(2.5)}/>`;
    if(w==='gun')b+=`<g transform="rotate(-70 60 180)"><rect x="20" y="172" width="84" height="18" rx="7" fill="#2e3350" ${st(2.5)}/><path d="M26 180 H94" stroke="${acc}" stroke-width="3" filter="url(#gl)"/><circle cx="104" cy="181" r="6" fill="${acc}" filter="url(#gl)"/></g>`;
    if(w==='book')b+=`<circle cx="36" cy="120" r="14" fill="url(#aura)" filter="url(#gl2)"/><circle cx="36" cy="120" r="7" fill="${acc}" filter="url(#gl)"/>`;
    // legs & boots
    if(!robe)b+=`<rect x="78" y="190" width="19" height="42" rx="8" fill="${shade(out,-.6)}" ${st()}/><rect x="103" y="190" width="19" height="42" rx="8" fill="${shade(out,-.55)}" ${st()}/>`;
    b+=`<path d="M74 228 h24 v16 q0 6 -6 6 h-14 q-6 0 -4 -6 Z" fill="url(#boot)" ${st()}/><path d="M102 228 h24 v16 q0 6 -6 6 h-14 q-6 0 -4 -6 Z" fill="url(#boot)" ${st()}/>`;
    if(robe)b+=`<path d="M66 172 L134 172 L154 238 Q100 252 46 238 Z" fill="url(#out)" ${st()}/><path d="M50 230 Q100 244 150 230 L153 237 Q100 251 47 237 Z" fill="url(#acc)"/><path d="M84 180 L76 242 M116 180 L124 242" stroke="#000" stroke-width="2" opacity=".2"/>`;
    // torso (back)
    b+=`<path d="M70 142 Q100 136 130 142 L136 194 Q100 202 64 194 Z" fill="url(#out)" ${st()}/><path d="M100 146 L100 190" stroke="${shade(out,-.45)}" stroke-width="2.5"/><path d="M66 184 Q100 192 134 184 L135 193 Q100 201 65 193 Z" fill="${shade(acc,-.35)}"/><path d="M80 152 Q100 160 120 152" stroke="url(#acc)" stroke-width="3" fill="none" opacity=".8"/>`;
    // arms (raised toward enemy slightly)
    const arm=(x1,y1,x2,y2,c)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`;
    b+=arm(72,150,56,182,shade(out,-.15))+arm(128,150,144,184,shade(out,-.25));
    b+=`<circle cx="55" cy="186" r="8.5" fill="${sk2}" ${st(2.5)}/><circle cx="145" cy="188" r="8.5" fill="${sk2}" ${st(2.5)}/>`;
    if(def.cls==='war'||def.cls==='tank')b+=`<ellipse cx="70" cy="146" rx="15" ry="10" fill="url(#metal)" ${st(2.5)}/><ellipse cx="130" cy="146" rx="15" ry="10" fill="url(#metal)" ${st(2.5)}/>`;
    if(w==='shield')b+=`<g transform="translate(200 0) scale(-1 1)"><path d="M26 150 Q52 140 80 150 L78 196 Q66 222 52 232 Q38 222 28 196 Z" fill="url(#metal)" ${st(3)}/><path d="M36 158 Q52 152 70 158 L69 194 Q60 212 52 220 Q44 212 37 194 Z" fill="${shade(acc,-.3)}"/></g>`;
    if(w==='book')b+=`<rect x="134" y="176" width="26" height="20" rx="3" fill="url(#acc)" ${st(2)}/>`;
    // cape over back
    if(def.cls==='war'&&!ex.includes('dwings'))b+=`<path d="M68 144 Q100 150 132 144 C142 180 148 220 156 242 Q100 232 44 242 C52 220 58 180 68 144 Z" fill="${shade(acc,-.4)}" ${st()}/><path d="M84 160 L76 236 M116 160 L124 236" stroke="#000" stroke-width="2" opacity=".2"/>`;
    if(ex.includes('scarf'))b+=`<path d="M70 138 Q100 150 130 138 L132 150 Q100 162 68 150 Z" fill="url(#acc)" ${st(2.5)}/><path d="M92 150 L84 196 L100 190 L104 152 Z" fill="url(#acc)" ${st(2.5)}/>`;
    // head (back): hair covers all
    b+=`<rect x="91" y="126" width="18" height="18" rx="6" fill="${sk2}"/>`;
    if(L.hs!==3){
      b+=`<path d="M44 90 C36 28 164 28 156 90 C158 118 140 140 100 144 C60 140 42 118 44 90 Z" fill="url(#hair)" ${st()}/>`;
      b+=`<path d="M100 36 Q96 90 100 140 M76 44 Q66 92 74 136 M124 44 Q134 92 126 136 M58 62 Q50 100 58 126 M142 62 Q150 100 142 126" stroke="${shade(hair,-.45)}" stroke-width="2.2" fill="none" opacity=".7" stroke-linecap="round"/><path d="M70 50 Q100 36 130 50" stroke="#fff" stroke-width="5" opacity=".3" fill="none" stroke-linecap="round"/>`;
      if(L.hs===0)b+=`<path d="M60 44 L52 22 L74 38 L80 14 L94 34 L108 10 L114 34 L132 18 L132 40 L150 34 L140 52" fill="url(#hair)" ${st()}/>`;
      if(L.hs===1)b+=`<path d="M52 110 C40 160 48 200 64 226 L80 212 L94 228 L108 212 L122 228 L138 212 C154 196 160 160 148 110 Q100 132 52 110 Z" fill="url(#hair)" ${st()}/><path d="M80 130 Q76 180 80 214 M100 134 Q100 184 100 222 M120 130 Q124 180 120 214" stroke="${shade(hair,-.45)}" stroke-width="2" fill="none" opacity=".6"/>`;
      if(L.hs===2)[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M52 62 C20 70 10 130 18 176 C22 200 34 214 40 222 C40 200 46 170 44 150 C54 120 60 96 66 78 Z" fill="url(#hair)" ${st()}/><circle cx="56" cy="66" r="7" fill="url(#acc)" ${st(2)}/></g>`});
    } else {
      const hc=L.hood||out;b+=`<path d="M38 100 C30 26 170 26 162 100 C164 130 140 150 100 152 C60 150 36 130 38 100 Z" fill="${hc}" ${st()}/><path d="M100 34 Q96 90 100 150" stroke="${shade(hc,-.35)}" stroke-width="2.5" fill="none"/><path d="M64 48 Q100 32 136 48" stroke="#fff" stroke-width="4" opacity=".25" fill="none"/>`;
      if(ex.includes('visor'))b+=`<path d="M40 96 L54 98 M160 96 L146 98" stroke="${acc}" stroke-width="5" filter="url(#gl)" stroke-linecap="round"/>`;
    }
    if(ex.includes('tail'))b+=`<path d="M100 212 C130 224 160 210 166 180 C168 166 160 160 154 168" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M100 212 C130 224 160 210 166 180 C168 166 160 160 154 168" fill="none" stroke="url(#hair)" stroke-width="8" stroke-linecap="round"/>`;
    if(ex.includes('wings'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M112 156 C146 116 188 104 196 84 C200 126 186 148 174 158 C188 160 190 176 178 186 C166 192 146 186 120 176 Z" fill="url(#wing)" ${st(2.5)}/><path d="M136 146 C158 136 174 124 188 104 M134 164 C156 160 170 156 182 148" stroke="${shade(L.wing||'#fff',-.3)}" stroke-width="2" fill="none"/></g>`});
    if(ex.includes('dwings'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M112 156 L148 100 L196 84 L184 118 L196 130 L176 140 L184 160 L160 160 L148 176 Z" fill="#2a1240" ${st(2.5)}/><path d="M148 102 L160 160 M168 96 L176 140" stroke="#7a2a9a" stroke-width="2"/></g>`});
    if(ex.includes('ears'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M54 58 L50 18 L84 42 Z" fill="url(#hair)" ${st()}/></g>`});
    if(ex.includes('horns'))[1,-1].forEach(s=>{b+=`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M62 50 C48 36 44 20 52 6 C56 22 66 32 76 42 Z" fill="${L.horn||'#e8dcff'}" ${st(2.5)}/></g>`});
    if(ex.includes('halo'))b+=`<ellipse cx="100" cy="20" rx="34" ry="8" fill="none" stroke="#ffe66b" stroke-width="5" filter="url(#gl)"/>`;
    if(ex.includes('crown'))b+=`<path d="M70 42 L74 18 L88 32 L100 12 L112 32 L126 18 L130 42 Z" fill="#ffd34a" ${st(2.5)}/>`;
    if(ex.includes('hat'))b+=`<path d="M30 70 Q100 44 170 70 Q170 82 100 78 Q30 82 30 70 Z" fill="${shade(out,-.2)}" ${st()}/><path d="M60 66 L96 2 Q104 -2 108 8 L140 64 Q100 54 60 66 Z" fill="url(#out)" ${st()}/><path d="M62 62 Q100 52 138 62 L136 54 Q100 44 64 54 Z" fill="url(#acc)"/>`;
    if(ex.includes('phones'))b+=`<path d="M46 88 C40 22 160 22 154 88" fill="none" stroke="${OL}" stroke-width="10"/><path d="M46 88 C40 22 160 22 154 88" fill="none" stroke="#3a3a5a" stroke-width="5"/><rect x="34" y="76" width="18" height="30" rx="8" fill="url(#acc)" ${st(2.5)}/><rect x="148" y="76" width="18" height="30" rx="8" fill="url(#acc)" ${st(2.5)}/>`;
    if(ex.includes('ribbon'))b+=`<path d="M100 120 L80 108 L82 132 Z M100 120 L120 108 L118 132 Z" fill="url(#acc)" ${st(2.5)}/><circle cx="100" cy="120" r="5" fill="${shade(acc,-.3)}" ${st(2)}/>`;
    return S(200,260,defs,b);
  }
  // ---------- MONSTER ----------
  function monster(type,col){
    const c2=shade(col,-.4),cH=shade(col,.5);
    const defs=rg('bd',[cH,col,c2],.38,.3)+lg('dk',[shade(col,-.2),shade(col,-.6)])+rg('aura',[col+'99',col+'00'],.5,.5);
    const eyes=(x1,x2,y,r=12,ang=true)=>[x1,x2].map((x,i)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.15}" fill="#fff" ${st(2.5)}/><ellipse cx="${x+(i?-2:2)}" cy="${y+2}" rx="${r*.55}" ry="${r*.7}" fill="#ff2a4a"/><circle cx="${x+(i?-1:3)}" cy="${y-2}" r="${r*.25}" fill="#fff"/>`+(ang?`<path d="M${x-r} ${y-r-(i?2:9)} L${x+r} ${y-r-(i?9:2)}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`:'')).join('');
    let b=``;
    if(type==='slime')b+=`<path d="M26 170 C14 120 50 52 100 52 C150 52 186 120 174 170 Q100 186 26 170 Z" fill="url(#bd)" ${st(3.5)}/><ellipse cx="70" cy="84" rx="16" ry="9" fill="#fff" opacity=".55" transform="rotate(-25 70 84)"/><circle cx="92" cy="72" r="4" fill="#fff" opacity=".7"/>`+eyes(76,124,120)+`<path d="M88 150 Q100 142 112 150" stroke="${OL}" stroke-width="4" fill="none"/>`;
    if(type==='bot')b+=`<path d="M100 24 V44" stroke="${OL}" stroke-width="5"/><circle cx="100" cy="20" r="8" fill="#ff2a4a" filter="url(#gl)"/><rect x="42" y="42" width="116" height="92" rx="28" fill="url(#bd)" ${st(3.5)}/><rect x="56" y="62" width="88" height="46" rx="18" fill="#140b24" ${st(2.5)}/><rect x="68" y="78" width="20" height="10" rx="5" fill="#ff2a4a" filter="url(#gl)"/><rect x="112" y="78" width="20" height="10" rx="5" fill="#ff2a4a" filter="url(#gl)"/><rect x="62" y="134" width="76" height="40" rx="16" fill="url(#dk)" ${st(3)}/><circle cx="100" cy="154" r="9" fill="#ff2a4a" filter="url(#gl)"/><ellipse cx="72" cy="188" rx="14" ry="7" fill="#3ad1ff" filter="url(#gl)" opacity=".8"/><ellipse cx="128" cy="188" rx="14" ry="7" fill="#3ad1ff" filter="url(#gl)" opacity=".8"/><rect x="24" y="80" width="20" height="40" rx="10" fill="url(#dk)" ${st(3)}/><rect x="156" y="80" width="20" height="40" rx="10" fill="url(#dk)" ${st(3)}/>`;
    if(type==='bat')b+=[1,-1].map(s=>`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M130 100 C150 60 186 52 196 70 C182 76 186 92 174 98 C182 110 172 124 160 120 C158 134 140 134 132 124 Z" fill="url(#dk)" ${st(3)}/><path d="M124 60 L136 24 L146 66 Z" fill="url(#bd)" ${st(3)}/></g>`).join('')+`<circle cx="100" cy="110" r="52" fill="url(#bd)" ${st(3.5)}/><ellipse cx="78" cy="80" rx="12" ry="7" fill="#fff" opacity=".45" transform="rotate(-30 78 80)"/>`+eyes(80,120,106,11)+`<path d="M88 136 l5 10 5 -10 M104 136 l5 10 5 -10" fill="#fff" ${st(2)}/>`;
    if(type==='golem')b+=`<rect x="40" y="70" width="120" height="96" rx="26" fill="url(#bd)" ${st(3.5)}/><rect x="62" y="30" width="76" height="56" rx="20" fill="url(#bd)" ${st(3.5)}/><rect x="16" y="86" width="34" height="70" rx="16" fill="url(#dk)" ${st(3)}/><rect x="150" y="86" width="34" height="70" rx="16" fill="url(#dk)" ${st(3)}/><rect x="56" y="160" width="34" height="32" rx="12" fill="url(#dk)" ${st(3)}/><rect x="110" y="160" width="34" height="32" rx="12" fill="url(#dk)" ${st(3)}/><path d="M70 100 L90 120 L80 140 M130 96 L112 118 L124 140" stroke="#ffb020" stroke-width="4" filter="url(#gl)" fill="none"/><circle cx="100" cy="120" r="13" fill="#ffd84a" filter="url(#gl)"/><rect x="74" y="50" width="18" height="10" rx="5" fill="#ffd84a" filter="url(#gl)"/><rect x="108" y="50" width="18" height="10" rx="5" fill="#ffd84a" filter="url(#gl)"/>`;
    if(type==='ghost')b+=`<path d="M40 180 L40 100 C40 40 160 40 160 100 L160 180 Q150 166 140 180 Q130 194 120 180 Q110 166 100 180 Q90 194 80 180 Q70 166 60 180 Q50 194 40 180 Z" fill="url(#bd)" opacity=".92" ${st(3.5)}/><ellipse cx="74" cy="74" rx="14" ry="8" fill="#fff" opacity=".5" transform="rotate(-30 74 74)"/><ellipse cx="80" cy="104" rx="10" ry="15" fill="#140b24"/><ellipse cx="120" cy="104" rx="10" ry="15" fill="#140b24"/><circle cx="80" cy="102" r="5" fill="#ff2a4a" filter="url(#gl)"/><circle cx="120" cy="102" r="5" fill="#ff2a4a" filter="url(#gl)"/><ellipse cx="100" cy="140" rx="12" ry="8" fill="#140b24"/>`;
    return S(200,200,defs,b);
  }

  // ---------- SPRITE (companion) ----------
  function sprite(d){
    const c=d.c1,a=d.c2,c2=shade(c,-.35),cH=shade(c,.5);
    const defs=rg('bd',[cH,c,c2],.38,.3)+rg('ac',[shade(a,.5),a,shade(a,-.3)],.4,.35)+rg('aura',[a+'aa',a+'00'],.5,.5)+lg('wing',[shade(a,.5)+'ee',a+'99']);
    const cute=(x,y,r=11)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.2}" fill="#1b1030"/><ellipse cx="${x}" cy="${y+3}" rx="${r*.7}" ry="${r*.7}" fill="${d.eye||a}" opacity=".85"/><circle cx="${x-r*.35}" cy="${y-r*.45}" r="${r*.38}" fill="#fff"/><circle cx="${x+r*.35}" cy="${y+r*.4}" r="${r*.18}" fill="#fff"/>`;
    const blush=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#ff6a9a" opacity=".5"/>`;
    let b=``;
    switch(d.shape){
      case 'whale':b+=`<path d="M36 112 C10 90 6 70 14 60 C26 76 34 86 46 92 Z" fill="url(#bd)" ${st(3)}/><path d="M36 112 C10 126 8 146 16 156 C28 140 36 130 48 124 Z" fill="url(#bd)" ${st(3)}/><path d="M40 108 C40 64 90 50 130 56 C172 62 190 96 184 124 C178 154 140 168 100 166 C64 164 40 146 40 108 Z" fill="url(#bd)" ${st(3.5)}/><path d="M56 132 C80 160 150 164 178 128 C170 150 140 164 100 164 C74 164 60 152 56 132 Z" fill="${a}" opacity=".85"/><ellipse cx="96" cy="72" rx="20" ry="8" fill="#fff" opacity=".45"/>`+[[80,96],[106,88],[124,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".8"/>`).join('')+cute(146,106,10)+blush(158,126)+`<path d="M128 46 C126 24 140 14 136 4 M140 48 C146 30 160 26 162 14" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#gl)"/>`;break;
      case 'cat':b+=`<path d="M70 30 L100 40 L130 30" stroke="${OL}" stroke-width="4" fill="none"/><ellipse cx="100" cy="28" rx="40" ry="6" fill="${a}" opacity=".6" filter="url(#gl)"/>`+[1,-1].map(s=>`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M52 74 L48 28 L86 54 Z" fill="url(#bd)" ${st(3)}/><path d="M57 66 L55 40 L76 56 Z" fill="${a}"/></g>`).join('')+`<ellipse cx="100" cy="98" rx="58" ry="50" fill="url(#bd)" ${st(3.5)}/><ellipse cx="100" cy="160" rx="34" ry="22" fill="url(#bd)" ${st(3)}/><rect x="66" y="150" width="68" height="8" rx="4" fill="${a}" filter="url(#gl)"/>`+cute(78,98,12)+cute(122,98,12)+`<path d="M94 118 Q100 124 106 118" stroke="${OL}" stroke-width="3" fill="none"/>`+blush(66,118)+blush(134,118)+`<path d="M40 104 H18 M40 112 H20 M160 104 H182 M160 112 H180" stroke="${OL}" stroke-width="2.5"/>`;break;
      case 'fox':b+=`<path d="M60 140 C10 140 6 70 40 50 C40 80 60 100 78 110 Z" fill="url(#bd)" ${st(3)}/><path d="M40 50 C30 66 30 84 40 96 C44 80 50 66 40 50 Z" fill="#fff"/><ellipse cx="104" cy="146" rx="46" ry="30" fill="url(#bd)" ${st(3.5)}/><ellipse cx="106" cy="156" rx="26" ry="16" fill="#fff8f0"/>`+[1,-1].map(s=>`<g transform="translate(118 0) scale(${s} 1) translate(-118 0)"><path d="M94 70 L86 22 L118 50 Z" fill="url(#bd)" ${st(3)}/><path d="M97 62 L92 36 L110 52 Z" fill="${a}"/></g>`).join('')+`<path d="M78 84 C78 50 158 50 158 84 C158 108 136 124 118 126 C100 124 78 108 78 84 Z" fill="url(#bd)" ${st(3.5)}/><path d="M92 102 C100 120 136 120 144 102 C140 118 128 126 118 126 C108 126 96 118 92 102 Z" fill="#fff8f0"/>`+cute(102,88,9)+cute(134,88,9)+`<circle cx="118" cy="106" r="4" fill="${OL}"/>`;break;
      case 'dragon':b+=[1,-1].map(s=>`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M128 100 L170 40 L196 52 L186 80 L198 96 L176 104 L182 124 L150 120 Z" fill="url(#wing)" ${st(3)}/></g>`).join('')+`<path d="M130 150 C170 160 186 140 180 120" stroke="${OL}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M130 150 C170 160 186 140 180 120" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M176 112 l10 -8 2 14 Z" fill="${a}"/><ellipse cx="100" cy="142" rx="40" ry="38" fill="url(#bd)" ${st(3.5)}/><ellipse cx="100" cy="152" rx="24" ry="24" fill="${shade(c,.6)}"/><path d="M74 54 L62 22 L86 46 M126 54 L138 22 L114 46" fill="#f4eeff" ${st(2.5)}/><ellipse cx="100" cy="80" rx="44" ry="36" fill="url(#bd)" ${st(3.5)}/>`+cute(82,80,10)+cute(118,80,10)+`<path d="M90 100 Q100 106 110 100" stroke="${OL}" stroke-width="3" fill="none"/><circle cx="92" cy="96" r="2" fill="${OL}"/><circle cx="108" cy="96" r="2" fill="${OL}"/>`;break;
      case 'jelly':b+=[56,76,96,116,136].map((x,i)=>`<path d="M${x+4} 110 C${x-6} 140 ${x+14} 160 ${x} 190" stroke="${i%2?a:c}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9" filter="url(#gl)"/>`).join('')+`<path d="M34 114 C30 50 170 50 166 114 Q150 104 134 116 Q118 104 100 116 Q82 104 66 116 Q50 104 34 114 Z" fill="url(#bd)" opacity=".95" ${st(3.5)}/><ellipse cx="74" cy="66" rx="16" ry="8" fill="#fff" opacity=".5" transform="rotate(-20 74 66)"/>`+cute(80,88,9)+cute(120,88,9)+blush(64,102)+blush(136,102)+[[60,48],[140,44],[100,36]].map(([x,y])=>`<path d="M${x} ${y-6} l2 4 5 2 -5 2 -2 4 -2 -4 -5 -2 5 -2 Z" fill="${a}" filter="url(#gl)"/>`).join('');break;
      case 'slime':b+=`<path d="M24 172 C10 120 50 60 100 60 C150 60 190 120 176 172 Q100 188 24 172 Z" fill="url(#bd)" opacity=".95" ${st(3.5)}/><ellipse cx="66" cy="94" rx="18" ry="10" fill="#fff" opacity=".55" transform="rotate(-30 66 94)"/><path d="M66 62 L72 30 L88 50 L100 22 L112 50 L128 30 L134 62 Z" fill="#ffd34a" ${st(3)}/><circle cx="100" cy="44" r="6" fill="${a}" filter="url(#gl)"/>`+cute(78,122,12)+cute(122,122,12)+`<path d="M92 146 Q100 154 108 146" stroke="${OL}" stroke-width="3.5" fill="none"/>`+blush(60,140)+blush(140,140);break;
      case 'moth':b+=[1,-1].map(s=>`<g transform="translate(100 0) scale(${s} 1) translate(-100 0)"><path d="M104 96 C130 30 196 30 192 80 C188 108 150 112 108 104 Z" fill="url(#wing)" ${st(3)}/><circle cx="156" cy="72" r="14" fill="${shade(a,-.2)}" opacity=".8"/><circle cx="156" cy="72" r="6" fill="#fff" opacity=".8"/><path d="M104 108 C140 110 176 130 164 164 C148 184 118 150 104 116 Z" fill="url(#wing)" ${st(3)}/></g>`).join('')+`<ellipse cx="100" cy="122" rx="16" ry="46" fill="url(#bd)" ${st(3)}/><circle cx="100" cy="76" r="26" fill="url(#bd)" ${st(3.5)}/><path d="M90 54 C84 30 72 22 64 24 M110 54 C116 30 128 22 136 24" stroke="${OL}" stroke-width="3" fill="none"/><circle cx="64" cy="24" r="5" fill="${a}" filter="url(#gl)"/><circle cx="136" cy="24" r="5" fill="${a}" filter="url(#gl)"/>`+cute(90,76,7)+cute(110,76,7);break;
      case 'scorp':b+=`<path d="M128 140 C170 130 176 70 140 50" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M128 140 C170 130 176 70 140 50" stroke="url(#bd)" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M140 50 C124 40 114 46 112 58 C124 54 132 58 136 66 Z" fill="${a}" filter="url(#gl)" ${st(2.5)}/>`+[1,-1].map(s=>`<g transform="translate(90 0) scale(${s} 1) translate(-90 0)"><path d="M60 128 L36 108 M60 140 L32 136 M62 150 L38 162" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M52 112 C30 100 18 80 28 70 C38 80 48 84 58 90" fill="url(#bd)" ${st(3)}/></g>`).join('')+`<ellipse cx="90" cy="140" rx="50" ry="34" fill="url(#bd)" ${st(3.5)}/><path d="M60 126 Q90 116 120 126 M56 142 Q90 132 124 142" stroke="${c2}" stroke-width="3" fill="none"/>`+cute(74,140,9)+cute(104,140,9);break;
      case 'golem':b+=`<rect x="44" y="70" width="112" height="90" rx="28" fill="url(#bd)" ${st(3.5)}/><rect x="64" y="34" width="72" height="50" rx="20" fill="url(#bd)" ${st(3.5)}/><rect x="18" y="86" width="32" height="64" rx="16" fill="url(#bd)" ${st(3)}/><rect x="150" y="86" width="32" height="64" rx="16" fill="url(#bd)" ${st(3)}/><rect x="60" y="154" width="30" height="30" rx="12" fill="${c2}" ${st(3)}/><rect x="110" y="154" width="30" height="30" rx="12" fill="${c2}" ${st(3)}/><circle cx="100" cy="116" r="16" fill="url(#ac)" filter="url(#gl)" ${st(2.5)}/><path d="M38 70 q6 -10 14 -4 M150 66 q8 -8 14 0" stroke="#7aff7a" stroke-width="5" fill="none" stroke-linecap="round"/>`+cute(86,58,8)+cute(114,58,8);break;
      case 'bird':b+=`<path d="M60 150 C30 170 20 186 30 196 M70 156 C50 180 50 194 60 198 M80 158 C74 182 80 196 90 196" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round" filter="url(#gl)"/><path d="M56 110 C20 100 10 70 22 56 C40 76 60 82 78 90 Z" fill="url(#ac)" ${st(3)}/><ellipse cx="100" cy="120" rx="50" ry="46" fill="url(#bd)" ${st(3.5)}/><ellipse cx="104" cy="134" rx="30" ry="24" fill="${shade(c,.6)}"/><path d="M92 76 C84 50 96 34 104 28 C104 46 112 56 116 74 C120 56 132 50 140 52 C130 64 126 74 124 84 Z" fill="url(#ac)" filter="url(#gl)" ${st(2.5)}/>`+cute(88,112,10)+cute(122,112,10)+`<path d="M98 126 L106 140 L114 126 Z" fill="#ffb020" ${st(2.5)}/>`+blush(74,132)+blush(136,132);break;
    }
    return S(200,200,defs,b);
  }

  const svgCache=new Map(),cvCache=new Map(),pend=[],OVR={};
  function override(key,src,scale=1){OVR[key]={src,scale}}
  const EOVR={};function enemyOverride(type,src,scale=1){EOVR[type]={src,scale}}
  function tinted(key,type,col){const o=EOVR[type];const img=new Image();const c=document.createElement('canvas');c.width=1;c.height=1;c.ready=false;c.ovs=o.scale;
    const p=new Promise(res=>{img.onload=()=>{c.width=img.naturalWidth;c.height=img.naturalHeight;const g=c.getContext('2d');g.drawImage(img,0,0);
      g.globalCompositeOperation='multiply';g.globalAlpha=.85;g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='color';g.globalAlpha=.5;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='screen';g.globalAlpha=.12;g.fillStyle='#ffffff';g.fillRect(0,0,c.width,c.height);
      g.globalCompositeOperation='destination-in';g.globalAlpha=1;g.drawImage(img,0,0);c.ready=true;try{svgCache.set(key,c.toDataURL('image/webp',.85))}catch(e){}res()};img.onerror=res});
    img.src=o.src;cvCache.set(key,c);pend.push(p);return c}
  const toUrl=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
  function url(key,fn){if(OVR[key])return OVR[key].src;if(key.startsWith('m:')){const t=key.slice(2).replace(/#.*/,'');if(EOVR[t]){if(!cvCache.has(key))tinted(key,t,key.slice(2+t.length));return svgCache.get(key)||EOVR[t].src}}if(!svgCache.has(key))svgCache.set(key,toUrl(fn()));return svgCache.get(key)}
  // raster canvas for fast drawing in game canvases
  function get(key,fn){
    if(cvCache.has(key))return cvCache.get(key);
    if(key.startsWith('m:')){const t=key.slice(2).replace(/#.*/,'');if(EOVR[t])return tinted(key,t,key.slice(2+t.length))}
    const u=url(key,fn);const img=new Image();const c=document.createElement('canvas');c.width=1;c.height=1;c.ready=false;c.ovs=OVR[key]?OVR[key].scale:1;
    const p=new Promise(res=>{img.onload=()=>{c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);c.ready=true;res()};img.onerror=res});
    img.src=u;cvCache.set(key,c);pend.push(p);return c;
  }
  const ready=()=>Promise.all(pend);
  return {hero,heroBack,monster,sprite,get,url,shade,ready,override,enemyOverride};
})();
// ===== SCENE: smooth high-res neon backgrounds =====
const SCENE=(()=>{
  const R=(seed=>()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646})(12345);
  const rr=(a,b,r)=>a+(r||Math.random)()*(b-a);
  function sky(g,W,H,p,hz){
    const gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,p.sky[0]);gr.addColorStop(.6,p.sky[1]);gr.addColorStop(1,p.sky[2]);g.fillStyle=gr;g.fillRect(0,0,W,hz+2);
    for(let i=0;i<140;i++){const x=Math.random()*W,y=Math.random()*hz*.8,r=Math.random()*1.3*p.k+.3;g.globalAlpha=Math.random()*.8+.2;g.fillStyle=Math.random()<.15?p.n2:'#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.globalAlpha=1;
    // aurora bands
    for(let i=0;i<3;i++){const y=hz*(.18+i*.13);const a=g.createLinearGradient(0,y-40*p.k,0,y+40*p.k);a.addColorStop(0,'transparent');a.addColorStop(.5,i%2?p.n1+'30':p.n2+'26');a.addColorStop(1,'transparent');g.fillStyle=a;g.beginPath();g.moveTo(0,y);for(let x=0;x<=W;x+=W/8)g.lineTo(x,y+Math.sin(x/W*6+i)*18*p.k);g.lineTo(W,y+50*p.k);g.lineTo(0,y+50*p.k);g.fill()}
    // moon
    if(p.moon!==false){const mx=W*.78,my=hz*.28,mr=22*p.k;const mg=g.createRadialGradient(mx,my,mr*.5,mx,my,mr*5);mg.addColorStop(0,p.moonC+'88');mg.addColorStop(1,'transparent');g.fillStyle=mg;g.fillRect(mx-mr*5,my-mr*5,mr*10,mr*10);
      const m2=g.createRadialGradient(mx-mr*.3,my-mr*.3,mr*.1,mx,my,mr);m2.addColorStop(0,'#fff');m2.addColorStop(1,p.moonC);g.fillStyle=m2;g.beginPath();g.arc(mx,my,mr,0,7);g.fill()}
  }
  function skyline(g,W,H,p,hz){
    const layers=[{h:.5,c:p.b[0],lit:.18,w:[18,40]},{h:.36,c:p.b[1],lit:.3,w:[24,56]},{h:.22,c:p.b[2],lit:.45,w:[30,70]}];
    layers.forEach((L,li)=>{let x=-rr(0,20)*p.k;
      while(x<W){const bw=rr(L.w[0],L.w[1])*p.k,bh=rr(.35,1)*L.h*hz;const top=hz-bh+li*6*p.k;
        const bg=g.createLinearGradient(0,top,0,hz);bg.addColorStop(0,L.c);bg.addColorStop(1,p.b[3]);g.fillStyle=bg;g.fillRect(x,top,bw,hz-top+2);
        if(Math.random()<.4){g.fillRect(x+bw*.4,top-12*p.k,1.5*p.k,12*p.k);g.fillStyle=p.n1;g.shadowColor=p.n1;g.shadowBlur=8*p.k;g.beginPath();g.arc(x+bw*.4+.7*p.k,top-12*p.k,1.6*p.k,0,7);g.fill();g.shadowBlur=0}
        const ws=4*p.k;for(let wy=top+5*p.k;wy<hz-4*p.k;wy+=ws*1.8)for(let wx=x+3*p.k;wx<x+bw-4*p.k;wx+=ws*1.6)if(Math.random()<L.lit){g.globalAlpha=rr(.25,.8);g.fillStyle=Math.random()<.5?p.win[0]:p.win[1];g.fillRect(wx,wy,ws*.8,ws)}
        g.globalAlpha=1;
        if(li>0&&Math.random()<.35){const sc=Math.random()<.5?p.n1:p.n2;g.shadowColor=sc;g.shadowBlur=14*p.k;g.fillStyle=sc;const sy=top+rr(6,30)*p.k;
          if(Math.random()<.5)g.fillRect(x+3*p.k,sy,bw-6*p.k,2.5*p.k);else{g.fillRect(x+bw-6*p.k,sy,3*p.k,rr(14,34)*p.k)}g.shadowBlur=0}
        x+=bw+rr(0,4)*p.k}
      const fog=g.createLinearGradient(0,hz-L.h*hz*.4,0,hz);fog.addColorStop(0,'transparent');fog.addColorStop(1,p.fog);g.fillStyle=fog;g.fillRect(0,hz-L.h*hz*.4,W,L.h*hz*.4+2)});
  }
  function floor(g,W,H,p,hz){
    const fg=g.createLinearGradient(0,hz,0,H);fg.addColorStop(0,p.f[0]);fg.addColorStop(1,p.f[1]);g.fillStyle=fg;g.fillRect(0,hz,W,H-hz);
    // reflections
    for(let i=0;i<14;i++){const x=rr(0,W),c=Math.random()<.5?p.n1:p.n2;const rg=g.createLinearGradient(0,hz,0,hz+rr(.15,.4)*H);rg.addColorStop(0,c+'55');rg.addColorStop(1,'transparent');g.fillStyle=rg;g.fillRect(x,hz,rr(3,10)*p.k,H*.4)}
    g.save();g.strokeStyle=p.grid;g.shadowColor=p.grid;g.shadowBlur=6*p.k;g.lineWidth=1.2*p.k;
    for(let i=-14;i<=14;i++){g.globalAlpha=.32;g.beginPath();g.moveTo(W/2+i*W*.04,hz);g.lineTo(W/2+i*W*.32,H);g.stroke()}
    for(let i=1;i<18;i++){const y=hz+Math.pow(i/18,1.9)*(H-hz);g.globalAlpha=.1+i/18*.35;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    g.restore();
    const hl=g.createLinearGradient(0,hz-6*p.k,0,hz+10*p.k);hl.addColorStop(0,'transparent');hl.addColorStop(.5,p.n2+'aa');hl.addColorStop(1,'transparent');g.fillStyle=hl;g.fillRect(0,hz-6*p.k,W,16*p.k);
  }
  function vignette(g,W,H){const v=g.createRadialGradient(W/2,H*.55,Math.min(W,H)*.3,W/2,H*.5,Math.max(W,H)*.75);v.addColorStop(0,'transparent');v.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=v;g.fillRect(0,0,W,H)}
  const PAL={
    street:{sky:['#050314','#1c0a3c','#4a1660'],b:['#1a1040','#140c30','#0c0820','#06040f'],n1:'#ff3d8a',n2:'#3ad1ff',win:['#ffd0f0','#9ff3ff'],fog:'#3a1660aa',f:['#1a0d34','#05030c'],grid:'#ff3d8a',moonC:'#ffe0f0'},
    rift:{sky:['#03010a','#1a0044','#5a0a8a'],b:['#1a0a3a','#120630','#0a041c','#04020a'],n1:'#b45cff',n2:'#00ffc8',win:['#e0c8ff','#9fffe8'],fog:'#5a0a8a99',f:['#14062c','#030108'],grid:'#b45cff',moonC:'#c8a8ff'},
    arena:{sky:['#0a0310','#3a0a24','#7a2a20'],b:['#2a0c24','#1e081a','#120410','#06020a'],n1:'#ffb020',n2:'#ff3d5a',win:['#ffe0a0','#ffb0b0'],fog:'#7a2a2099',f:['#24081c','#060208'],grid:'#ffb020',moonC:'#ffd0a0'},
    boss:{sky:['#080005','#2a0010','#6a0a1a'],b:['#24060e','#1a040a','#100206','#050102'],n1:'#ff2a4a',n2:'#ffb020',win:['#ffb0a0','#ffd080'],fog:'#6a0a1a99',f:['#1c040a','#050102'],grid:'#ff2a4a',moonC:'#ff9a9a'},
    guild:{sky:['#030814','#0c2440','#1a4a6a'],b:['#0c2038','#08182c','#06101e','#02060c'],n1:'#ffd84a',n2:'#3ad1ff',win:['#fff0b0','#b0f0ff'],fog:'#1a4a6a99',f:['#0a1a30','#02050a'],grid:'#3ad1ff',moonC:'#e0f4ff'},
    camp:{sky:['#030208','#140a24','#3a1428'],b:['#160c22','#100818','#0a0410','#040208'],n1:'#ff9a3a',n2:'#ff3d8a',win:['#ffd0a0','#ffb0d0'],fog:'#3a142899',f:['#140a18','#040206'],grid:'#ff9a3a',moonC:'#fff0d0'},
  };
  function render(type,W,H,hzF=.38){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const p=Object.assign({k:Math.max(1,W/400)},PAL[type]||PAL.street);const hz=Math.round(H*hzF);
    sky(g,W,H,p,hz);skyline(g,W,H,p,hz);floor(g,W,H,p,hz);vignette(g,W,H);c.pal=p;c.hz=hz;return c}
  // ambient bokeh/embers layer
  function ambient(st,W,H,col,n=36){if(!st.amb)st.amb=[...Array(n)].map(()=>({x:Math.random()*W,y:Math.random()*H,r:rr(1,4)*W/400,v:rr(.1,.5)*W/400,a:rr(.1,.6),c:Math.random()<.5?col[0]:col[1]}));return st.amb}
  function drawAmbient(g,amb,W,H,t){g.save();g.globalCompositeOperation='lighter';amb.forEach(b=>{b.y-=b.v;b.x+=Math.sin(t/1500+b.y/50)*.3;if(b.y<-10){b.y=H+10;b.x=Math.random()*W}g.globalAlpha=b.a*(.6+.4*Math.sin(t/400+b.x));g.drawImage(PERF.glow(b.c),b.x-b.r*3,b.y-b.r*3,b.r*6,b.r*6)});g.restore()}
  return{render,ambient,drawAmbient,PAL};
})();
// ===== LOCATIONS: forest glade, rift tower interior, crystal cave; animated neon rifts =====
const LOC=(()=>{
  const R=(a,b)=>a+Math.random()*(b-a);
  const lgr=(g,x0,y0,x1,y1,stops)=>{const gr=g.createLinearGradient(x0,y0,x1,y1);stops.forEach(([o,c])=>gr.addColorStop(o,c));return gr};
  const glow=(g,x,y,r,c,a=1)=>{g.globalAlpha=a;g.drawImage(PERF.soft(c),x-r,y-r,r*2,r*2);g.globalAlpha=1};

  // ---------- FOREST GLADE ----------
  function tree(g,x,baseY,h,k,c1,c2,leafA){
    const tw=h*.09;g.fillStyle=lgr(g,x-tw,0,x+tw,0,[[0,c2],[.5,c1],[1,c2]]);
    g.beginPath();g.moveTo(x-tw,baseY);g.quadraticCurveTo(x-tw*.6,baseY-h*.5,x-tw*.35,baseY-h*.75);g.lineTo(x+tw*.35,baseY-h*.75);g.quadraticCurveTo(x+tw*.6,baseY-h*.5,x+tw,baseY);g.fill();
    // roots
    g.beginPath();g.moveTo(x-tw*2.2,baseY);g.quadraticCurveTo(x-tw,baseY-tw,x-tw*.6,baseY-tw*2);g.lineTo(x+tw*.6,baseY-tw*2);g.quadraticCurveTo(x+tw,baseY-tw,x+tw*2.2,baseY);g.fill();
    // canopy blobs
    for(let i=0;i<9;i++){const a=i/9*Math.PI*2,rr=h*.22;const bx=x+Math.cos(a)*rr*1.1,by=baseY-h*.82+Math.sin(a)*rr*.6;
      const r=h*R(.16,.24);g.fillStyle=lgr(g,bx,by-r,bx,by+r,[[0,leafA[0]],[.6,leafA[1]],[1,leafA[2]]]);g.beginPath();g.arc(bx,by,r,0,7);g.fill()}
    g.fillStyle=lgr(g,x,baseY-h*1.1,x,baseY-h*.6,[[0,leafA[0]],[1,leafA[1]]]);g.beginPath();g.arc(x,baseY-h*.92,h*.26,0,7);g.fill();
  }
  function forest(W,H,hz){
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const k=W/400;
    // twilight sky
    g.fillStyle=lgr(g,0,0,0,hz,[[0,'#3a9cf0'],[.5,'#9ad8ff'],[.85,'#fff0d0'],[1,'#ffe0b0']]);g.fillRect(0,0,W,hz+4);
    for(let i=0;i<0;i++){g.globalAlpha=R(.2,.9);g.fillStyle='#fff';g.beginPath();g.arc(R(0,W),R(0,hz*.55),R(.4,1.4)*k,0,7);g.fill()}g.globalAlpha=1;
    // moons
    glow(g,W*.22,hz*.25,140*k,'#fff6c0',.8);g.fillStyle=lgr(g,0,hz*.25-26*k,0,hz*.25+26*k,[[0,'#fffbe0'],[1,'#ffd860']]);g.beginPath();g.arc(W*.22,hz*.25,26*k,0,7);g.fill();[[.55,.2,1.1],[.85,.35,.8],[.35,.5,.7]].forEach(([fx,fy,s])=>{g.fillStyle='rgba(255,255,255,.92)';[[0,0,20],[16,-8,16],[32,0,18],[-16,4,12]].forEach(([dx,dy,r])=>{g.beginPath();g.arc(W*fx+dx*k*s,hz*fy+dy*k*s,r*k*s,0,7);g.fill()})});

    // distant mountains
    [[.62,'#a8b8ec'],[.74,'#8aa4dc'],[.86,'#6a90c8']].forEach(([y,col],i)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,hz);let x=0;while(x<=W){g.lineTo(x,hz*y-Math.abs(Math.sin(x/W*(4+i*2)+i))*hz*.18-R(0,8)*k);x+=W/24}g.lineTo(W,hz);g.fill()});
    // far tree line
    for(let L=0;L<3;L++){const col=['#4a9a7a','#3a8a68','#2a7a58'][L];const n=10+L*4;for(let i=0;i<n;i++){const x=R(-.05,1.05)*W,h=R(.25,.45)*hz*(1+L*.25);g.fillStyle=col;g.beginPath();g.moveTo(x,hz+4);g.lineTo(x-h*.22,hz+4);g.lineTo(x,hz-h);g.lineTo(x+h*.22,hz+4);g.fill()}}
    // mist
    g.fillStyle=lgr(g,0,hz-60*k,0,hz+30*k,[[0,'rgba(255,255,255,0)'],[.6,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,hz-60*k,W,90*k);
    // meadow
    g.fillStyle=lgr(g,0,hz,0,H,[[0,'#8ad86a'],[.3,'#6ac858'],[.7,'#4aa848'],[1,'#2a7a38']]);g.fillRect(0,hz,W,H-hz);
    // lit clearing
    const cg=g.createRadialGradient(W/2,H*.62,0,W/2,H*.62,W*.75);cg.addColorStop(0,'rgba(255,250,200,.4)');cg.addColorStop(.6,'rgba(255,240,160,.12)');cg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=cg;g.fillRect(0,hz,W,H-hz);
    // stone path ring
    g.save();g.globalAlpha=.35;g.strokeStyle='#fff8d0';g.lineWidth=3*k;g.setLineDash([10*k,8*k]);g.beginPath();g.ellipse(W/2,H*.64,W*.42,H*.17,0,0,7);g.stroke();g.restore();
    // grass tufts
    for(let i=0;i<420;i++){const y=R(hz,H),d=(y-hz)/(H-hz);const x=R(0,W),h=(3+d*14)*k;g.strokeStyle=Math.random()<.5?'#3a9a3a':'#9ae870';g.globalAlpha=.5+d*.5;g.lineWidth=(1+d*1.4)*k;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+R(-3,3)*k,y-h*.6,x+R(-5,5)*k,y-h);g.stroke()}g.globalAlpha=1;
    // flowers
    for(let i=0;i<60;i++){const y=R(hz+20*k,H),d=(y-hz)/(H-hz);const x=R(0,W);const col=['#ff8ad8','#9ff3ff','#ffe27a','#c8a0ff'][i%4];glow(g,x,y,6*k*(.5+d),col,.5);g.fillStyle=col;g.beginPath();g.arc(x,y,(1+d*2)*k,0,7);g.fill()}
    // glowing mushrooms
    [[.08,.78],[.9,.74],[.15,.95],[.82,.97],[.04,.62]].forEach(([fx,fy])=>{const x=W*fx,y=H*fy,s=(8+fy*10)*k;glow(g,x,y-s,s*3,'#5affd8',.35);g.fillStyle='#e8fff8';g.fillRect(x-s*.15,y-s*.9,s*.3,s*.9);g.fillStyle=lgr(g,0,y-s*1.5,0,y-s*.8,[[0,'#7affe0'],[1,'#20a8a0']]);g.beginPath();g.ellipse(x,y-s*.95,s*.7,s*.45,0,Math.PI,0);g.fill();g.fillStyle='rgba(255,255,255,.7)';[[-.3,-1.15],[.2,-1.2],[.05,-1.05]].forEach(([a,b])=>{g.beginPath();g.arc(x+a*s,y+b*s,s*.08,0,7);g.fill()})});
    // big framing trees (left/right)
    const leaf=['#8ae86a','#4ab848','#2a8a38'];
    tree(g,-W*.02,H*.66,H*.62,k,'#8a5a34','#4a2a14',leaf);tree(g,W*1.02,H*.64,H*.6,k,'#8a5a34','#4a2a14',leaf);
    tree(g,W*.1,hz+12*k,H*.34,k,'#7a5030','#3a2414',['#ffb8d8','#ff8ac0','#d86aa0']);tree(g,W*.9,hz+16*k,H*.36,k,'#7a5030','#3a2414',['#ffb8d8','#ff8ac0','#d86aa0']);
    // hanging vines
    for(let i=0;i<10;i++){const x=R(0,W*.18)+(i%2?W*.82:0);const len=R(.1,.3)*H;g.strokeStyle='#2a6a4a';g.lineWidth=2*k;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+R(-10,10)*k,len*.5,x+R(-6,6)*k,len);g.stroke();g.fillStyle='#ff9ad8';g.beginPath();g.arc(x,len,2.5*k,0,7);g.fill()}
    // vignette
    const v=g.createRadialGradient(W/2,H*.55,Math.min(W,H)*.3,W/2,H*.5,Math.max(W,H)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(40,60,20,.22)');g.fillStyle=v;g.fillRect(0,0,W,H);
    c.pal={n1:'#7affd8',n2:'#ffb0e8'};c.hz=hz;c.amb='forest';return c;
  }

  // ---------- RIFT TOWER INTERIOR ----------
  function tower(W,H,hz,floor=1){
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const k=W/400;
    const hue=['#b45cff','#3ad1ff','#ff3d8a','#ffb020','#00ffc8'][(floor-1)%5];
    // back wall
    g.fillStyle=lgr(g,0,0,0,hz,[[0,'#3a2a6a'],[.5,'#5a4a94'],[1,'#7a6ab0']]);g.fillRect(0,0,W,hz+4);
    // stone bricks
    const bh=18*k,bw=44*k;for(let y=0;y<hz;y+=bh){const off=(Math.floor(y/bh)%2)*bw/2;for(let x=-bw;x<W+bw;x+=bw){const s=R(-.04,.04);g.fillStyle=`rgba(${130+s*400|0},${110+s*300|0},${180+s*400|0},${.45+y/hz*.3})`;g.fillRect(x+off+1.5*k,y+1.5*k,bw-3*k,bh-3*k)}}
    // great arched window with rift view
    const ax=W/2,aw=W*.34,ay=hz*.12,ah=hz*.78;
    g.save();g.beginPath();g.moveTo(ax-aw/2,ay+ah);g.lineTo(ax-aw/2,ay+aw/2);g.arc(ax,ay+aw/2,aw/2,Math.PI,0);g.lineTo(ax+aw/2,ay+ah);g.closePath();g.clip();
    g.fillStyle=lgr(g,0,ay,0,ay+ah,[[0,'#05010f'],[.6,'#2a0a50'],[1,hue]]);g.fillRect(ax-aw/2,ay,aw,ah);
    for(let i=0;i<40;i++){g.fillStyle='#fff';g.globalAlpha=R(.3,1);g.beginPath();g.arc(ax+R(-aw/2,aw/2),ay+R(0,ah*.7),R(.5,1.5)*k,0,7);g.fill()}g.globalAlpha=1;
    // vortex through window
    for(let i=12;i>0;i--){g.strokeStyle=i%2?hue:'#ffffff';g.globalAlpha=.08+i*.02;g.lineWidth=3*k;g.beginPath();g.ellipse(ax,ay+ah*.55,i*aw*.04,i*aw*.018,-.2,0,7);g.stroke()}g.globalAlpha=1;
    glow(g,ax,ay+ah*.55,aw*.35,hue,.6);g.restore();
    // window frame
    g.strokeStyle='#4a3a6a';g.lineWidth=10*k;g.beginPath();g.moveTo(ax-aw/2,ay+ah);g.lineTo(ax-aw/2,ay+aw/2);g.arc(ax,ay+aw/2,aw/2,Math.PI,0);g.lineTo(ax+aw/2,ay+ah);g.stroke();
    g.strokeStyle='#2a1e44';g.lineWidth=4*k;g.beginPath();g.moveTo(ax,ay);g.lineTo(ax,ay+ah);g.moveTo(ax-aw/2,ay+ah*.55);g.lineTo(ax+aw/2,ay+ah*.55);g.stroke();
    // pillars
    const pillar=(x,w)=>{g.fillStyle=lgr(g,x-w/2,0,x+w/2,0,[[0,'#1a1230'],[.35,'#4a3c70'],[.6,'#3a2e5c'],[1,'#120c22']]);g.fillRect(x-w/2,0,w,H*.8);
      g.fillStyle='#5a4a84';g.fillRect(x-w*.65,hz-8*k,w*1.3,12*k);g.fillRect(x-w*.65,0,w*1.3,10*k);
      for(let y=30*k;y<hz-20*k;y+=46*k){g.fillStyle=hue;g.globalAlpha=.75;g.fillRect(x-w*.08,y,w*.16,22*k);g.globalAlpha=1;glow(g,x,y+11*k,w*.6,hue,.25)}};
    pillar(W*.08,W*.11);pillar(W*.92,W*.11);pillar(W*.25,W*.07);pillar(W*.75,W*.07);
    // banners
    [[W*.165,'#7a1a4a'],[W*.835,'#1a3a7a']].forEach(([x,col])=>{g.fillStyle=col;g.beginPath();g.moveTo(x-16*k,hz*.08);g.lineTo(x+16*k,hz*.08);g.lineTo(x+16*k,hz*.6);g.lineTo(x,hz*.52);g.lineTo(x-16*k,hz*.6);g.fill();g.strokeStyle=hue;g.lineWidth=2*k;g.stroke();g.fillStyle=hue;g.beginPath();g.arc(x,hz*.25,7*k,0,7);g.fill()});
    // torches
    [[W*.165,hz*.72],[W*.835,hz*.72]].forEach(([x,y])=>{g.fillStyle='#3a2a1a';g.fillRect(x-3*k,y,6*k,18*k);glow(g,x,y-6*k,70*k,'#ff9a3a',.55)});
    // floor (tiled, perspective)
    g.fillStyle=lgr(g,0,hz,0,H,[[0,'#8a78b8'],[.4,'#6a5a98'],[1,'#3a2e5a']]);g.fillRect(0,hz,W,H-hz);
    g.save();g.strokeStyle='rgba(160,130,220,.22)';g.lineWidth=1.5*k;
    for(let i=-12;i<=12;i++){g.beginPath();g.moveTo(W/2+i*W*.05,hz);g.lineTo(W/2+i*W*.28,H);g.stroke()}
    for(let i=1;i<14;i++){const y=hz+Math.pow(i/14,1.8)*(H-hz);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}g.restore();
    // reflection from window
    const rf=g.createLinearGradient(0,hz,0,H*.85);rf.addColorStop(0,hue+'55');rf.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rf;g.beginPath();g.moveTo(ax-aw*.35,hz);g.lineTo(ax+aw*.35,hz);g.lineTo(ax+aw*.9,H*.85);g.lineTo(ax-aw*.9,H*.85);g.fill();
    // central rune circle
    g.save();g.translate(W/2,H*.63);g.scale(1,.38);g.strokeStyle=hue;g.globalAlpha=.55;g.lineWidth=3*k;g.shadowColor=hue;g.shadowBlur=14*k;
    g.beginPath();g.arc(0,0,W*.4,0,7);g.stroke();g.beginPath();g.arc(0,0,W*.33,0,7);g.stroke();
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.beginPath();g.moveTo(Math.cos(a)*W*.33,Math.sin(a)*W*.33);g.lineTo(Math.cos(a+2.09)*W*.33,Math.sin(a+2.09)*W*.33);g.stroke()}
    g.restore();
    // rubble
    for(let i=0;i<18;i++){const x=R(0,W),y=R(hz+10*k,H),s=R(3,9)*k*(1+(y-hz)/(H-hz));g.fillStyle='#3a2e54';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y-s*.6);g.lineTo(x+s*1.6,y);g.fill()}
    const v=g.createRadialGradient(W/2,H*.55,Math.min(W,H)*.28,W/2,H*.5,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.3)');g.fillStyle=v;g.fillRect(0,0,W,H);
    c.pal={n1:hue,n2:'#ffffff'};c.hz=hz;c.amb='tower';return c;
  }

  // ---------- CRYSTAL CAVE (arena / boss) ----------
  function cave(W,H,hz,col='#ff3d5a'){
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const k=W/400;
    g.fillStyle=lgr(g,0,0,0,H,[[0,'#060208'],[.4,'#1a0a1e'],[1,'#05020a']]);g.fillRect(0,0,W,H);
    glow(g,W/2,hz*.6,W*.6,col,.35);
    // stalactites
    for(let i=0;i<22;i++){const x=R(0,W),h=R(.1,.35)*hz,w=R(10,30)*k;g.fillStyle=lgr(g,x-w,0,x+w,0,[[0,'#120814'],[.5,'#2a1630'],[1,'#0c060e']]);g.beginPath();g.moveTo(x-w,0);g.lineTo(x+w,0);g.lineTo(x+R(-4,4)*k,h);g.fill()}
    // crystals
    const crystal=(x,y,h,w,cc)=>{glow(g,x,y-h*.5,h*.9,cc,.35);g.fillStyle=lgr(g,x-w,0,x+w,0,[[0,ARTshade(cc,-.4)],[.5,ARTshade(cc,.35)],[1,cc]]);g.beginPath();g.moveTo(x-w,y);g.lineTo(x-w*.6,y-h*.75);g.lineTo(x,y-h);g.lineTo(x+w*.6,y-h*.7);g.lineTo(x+w,y);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(x-w*.2,y-h*.85);g.lineTo(x,y-h);g.lineTo(x-w*.05,y-h*.4);g.fill()};
    [[.05,.62,90],[.13,.58,60],[.94,.6,100],[.86,.56,55],[.3,.47,40],[.72,.46,45]].forEach(([fx,fy,h])=>crystal(W*fx,H*fy,h*k,h*.28*k,col));
    g.fillStyle=lgr(g,0,hz,0,H,[[0,'#2a1424'],[.5,'#180a16'],[1,'#060206']]);g.beginPath();g.moveTo(0,hz+20*k);let x=0;while(x<=W){g.lineTo(x,hz+Math.sin(x/W*9)*8*k);x+=W/30}g.lineTo(W,H);g.lineTo(0,H);g.fill();
    // lava/energy cracks in floor
    g.save();g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=12*k;g.lineWidth=2.5*k;for(let i=0;i<7;i++){let px=R(0,W),py=R(hz+30*k,H);g.beginPath();g.moveTo(px,py);for(let j=0;j<5;j++){px+=R(-40,40)*k;py+=R(-12,12)*k;g.lineTo(px,py)}g.stroke()}g.restore();
    const v=g.createRadialGradient(W/2,H*.55,Math.min(W,H)*.28,W/2,H*.5,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=v;g.fillRect(0,0,W,H);
    c.pal={n1:col,n2:'#ffb020'};c.hz=hz;c.amb='cave';return c;
  }
  const ARTshade=(h,a)=>ART.shade(h,a);

  // ---------- animated neon rift cracks ----------
  function makeRifts(W,H,n,cols){
    const out=[];for(let i=0;i<n;i++){const cx=R(.12,.88)*W,cy=R(.1,.42)*H,len=R(.12,.22)*H,ang=R(-.6,.6)+Math.PI/2;
      const pts=[];let x=cx-Math.cos(ang)*len/2,y=cy-Math.sin(ang)*len/2;const seg=9;for(let j=0;j<=seg;j++){pts.push([x,y,R(.4,1)]);x+=Math.cos(ang)*len/seg+R(-14,14)*W/400;y+=Math.sin(ang)*len/seg}
      const br=[];for(let j=0;j<3;j++){const p=pts[2+j*2];const a=ang+R(.6,1.2)*(Math.random()<.5?-1:1);br.push([[p[0],p[1]],[p[0]+Math.cos(a)*len*.2,p[1]+Math.sin(a)*len*.2],[p[0]+Math.cos(a+.3)*len*.32,p[1]+Math.sin(a+.3)*len*.32]])}
      out.push({pts,br,col:cols[i%cols.length],ph:R(0,6),w:R(10,20)*W/400})}
    return out;
  }
  function drawRifts(g,rifts,t,W,H){
    if(!rifts)return;g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
    rifts.forEach(r=>{const p=.7+.3*Math.sin(t/500+r.ph);
      // inner void tear
      g.globalAlpha=.85;g.fillStyle='#05010d';g.beginPath();r.pts.forEach(([x,y,o],i)=>{const off=r.w*o*.5*p;i?g.lineTo(x+off,y):g.moveTo(x+off,y)});for(let i=r.pts.length-1;i>=0;i--){const[x,y,o]=r.pts[i];g.lineTo(x-r.w*o*.5*p,y)}g.closePath();
      g.globalCompositeOperation='source-over';g.fill();g.globalCompositeOperation='lighter';
      // glow edges
      [[r.w*1.6,.18],[r.w*.7,.45],[2.5*W/400,1]].forEach(([lw,a],li)=>{g.globalAlpha=a*p;g.strokeStyle=li===2?'#ffffff':r.col;g.lineWidth=lw;g.shadowColor=r.col;g.shadowBlur=li===2?10:0;g.beginPath();r.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
        r.br.forEach(b=>{g.lineWidth=lw*.5;g.beginPath();b.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()})});
      g.shadowBlur=0;
      // leaking particles
      for(let i=0;i<5;i++){const q=r.pts[(Math.floor(t/90)+i*2)%r.pts.length];const f=((t/1200+i*.2+r.ph)%1);g.globalAlpha=(1-f)*.9;g.fillStyle=r.col;g.beginPath();g.arc(q[0]+Math.sin(f*6+i)*r.w,q[1]+f*40*W/400,(2.5-f*2)*W/400+.5,0,7);g.fill()}
    });g.restore();g.globalAlpha=1;
  }
  // ---------- ambient per location ----------
  function ambient(kind,st,W,H,t,g){
    const k=W/400;
    if(kind==='forest'){
      st.ff=st.ff||[...Array(34)].map(()=>({x:R(0,W),y:R(H*.2,H),ph:R(0,6),c:Math.random()<.6?'#fff6a0':'#ffb0e8'}));
      g.save();g.globalCompositeOperation='lighter';st.ff.forEach(f=>{f.x+=Math.sin(t/900+f.ph)*.5*k;f.y+=Math.cos(t/1100+f.ph)*.35*k;const a=.4+.6*Math.max(0,Math.sin(t/400+f.ph));glow(g,f.x,f.y,9*k,f.c,a*.6);g.globalAlpha=a;g.fillStyle='#fff';g.beginPath();g.arc(f.x,f.y,1.4*k,0,7);g.fill()});g.restore();
      st.lv=st.lv||[...Array(14)].map(()=>({x:R(0,W),y:R(-H,0),v:R(.4,1)*k,r:R(0,6),c:Math.random()<.5?'#ff9ad8':'#7acfa0'}));
      st.lv.forEach(l=>{l.y+=l.v;l.x+=Math.sin(t/700+l.r)*.8*k;if(l.y>H){l.y=-20;l.x=R(0,W)}g.save();g.translate(l.x,l.y);g.rotate(t/600+l.r);g.fillStyle=l.c;g.globalAlpha=.8;g.beginPath();g.ellipse(0,0,4*k,2*k,0,0,7);g.fill();g.restore()});
    } else if(kind==='tower'){
      st.em=st.em||[...Array(30)].map(()=>({x:R(0,W),y:R(0,H),v:R(.2,.7)*k,c:Math.random()<.5?'#ffb050':'#d0a0ff'}));
      g.save();g.globalCompositeOperation='lighter';st.em.forEach(e=>{e.y-=e.v;e.x+=Math.sin(t/800+e.y/40)*.4*k;if(e.y<-10){e.y=H+10;e.x=R(0,W)}glow(g,e.x,e.y,5*k,e.c,.7)});
      // torch flicker
      [[W*.165,H*.36*.72],[W*.835,H*.36*.72]].forEach(([x,y])=>{for(let i=0;i<5;i++){glow(g,x+R(-3,3)*k,y-R(4,16)*k,R(6,11)*k,i<2?'#fff2a0':'#ff7a1a',.8)}});
      g.restore();
    } else if(kind==='cave'){
      st.dr=st.dr||[...Array(26)].map(()=>({x:R(0,W),y:R(0,H),v:R(.2,.6)*k,c:Math.random()<.5?'#ff3d5a':'#ffb020'}));
      g.save();g.globalCompositeOperation='lighter';st.dr.forEach(e=>{e.y-=e.v;if(e.y<-10){e.y=H+10;e.x=R(0,W)}glow(g,e.x,e.y,4*k,e.c,.8)});g.restore();
    }
  }
  function town(W,H,hz){
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const k=W/400;
    g.fillStyle=lgr(g,0,0,0,hz,[[0,'#3a9cf0'],[.6,'#9ad8ff'],[1,'#ffeccc']]);g.fillRect(0,0,W,hz+4);
    [[.2,.18,1.2],[.7,.1,.9],[.9,.3,.7]].forEach(([fx,fy,s])=>{g.fillStyle='rgba(255,255,255,.92)';[[0,0,20],[16,-8,16],[32,0,18],[-16,4,12]].forEach(([dx,dy,r])=>{g.beginPath();g.arc(W*fx+dx*k*s,hz*fy+dy*k*s,r*k*s,0,7);g.fill()})});
    // houses row
    const roofs=['#e05a4a','#4a8ae0','#e0a03a','#8a5ad0','#4ab07a','#e06a9a'];let x=-10*k;let i=0;
    while(x<W){const w=R(48,70)*k,h=R(.42,.7)*hz,top=hz-h;const wall=['#fff4e0','#ffe8c8','#f0e0ff','#e0f4ff'][i%4];
      g.fillStyle=lgr(g,x,0,x+w,0,[[0,ARTshade(wall,-.08)],[.5,wall],[1,ARTshade(wall,-.15)]]);g.fillRect(x,top,w,h+4);
      for(let wy=top+12*k;wy<hz-14*k;wy+=22*k)for(let wx=x+8*k;wx<x+w-14*k;wx+=18*k){g.fillStyle='#6a4a2a';g.fillRect(wx-1*k,wy-1*k,12*k,14*k);g.fillStyle=lgr(g,0,wy,0,wy+12*k,[[0,'#aee4ff'],[1,'#5aa8e0']]);g.fillRect(wx,wy,10*k,12*k);g.fillStyle='#ff8ab0';g.fillRect(wx-1*k,wy+12*k,12*k,3*k)}
      const rc=roofs[i%roofs.length];g.fillStyle=lgr(g,0,top-34*k,0,top,[[0,ARTshade(rc,.2)],[1,ARTshade(rc,-.2)]]);g.beginPath();g.moveTo(x-6*k,top);g.lineTo(x+w/2,top-R(26,40)*k);g.lineTo(x+w+6*k,top);g.fill();
      x+=w+R(2,6)*k;i++}
    g.fillStyle=lgr(g,0,hz,0,H,[[0,'#e8d4a8'],[.5,'#d8c090'],[1,'#a88a5a']]);g.fillRect(0,hz,W,H-hz);
    for(let y=hz+4*k;y<H;y+=(6+((y-hz)/(H-hz))*12)*k){const s=(7+((y-hz)/(H-hz))*16)*k;const off=Math.random()*s;for(let xx=-off;xx<W;xx+=s*1.25){g.fillStyle=`rgba(${190+R(-20,20)|0},${160+R(-20,20)|0},${120+R(-20,20)|0},.6)`;g.beginPath();g.roundRect(xx,y,s*1.1,s*.5,s*.2);g.fill()}}
    g.save();g.translate(W/2,H*.63);g.scale(1,.36);g.strokeStyle='#fff6d0';g.globalAlpha=.7;g.lineWidth=4*k;g.beginPath();g.arc(0,0,W*.4,0,7);g.stroke();g.restore();
    [[.06,.5],[.94,.5]].forEach(([fx,fy])=>{const x=W*fx,y=H*fy;g.fillStyle='#4a3a2a';g.fillRect(x-2*k,y-60*k,4*k,60*k);glow(g,x,y-60*k,30*k,'#fff2a0',.6)});
    const v=g.createRadialGradient(W/2,H*.55,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(60,30,10,.2)');g.fillStyle=v;g.fillRect(0,0,W,H);
    c.pal={n1:'#ff3d8a',n2:'#3ad1ff'};c.hz=hz;c.amb='forest';return c;
  }
  const BGIMG={};
  const bgLoads=new Map();
  function loadBgs(names=BG_FILES){
    return Promise.all(names.map(n=>{
      if(!bgLoads.has(n)){
        bgLoads.set(n,new Promise(resolve=>{
          const im=new Image();
          im.fetchPriority=n==='city'?'high':'low';
          im.onload=()=>{BGIMG[n]=im;resolve()};
          im.onerror=()=>{bgLoads.delete(n);resolve()};
          im.src='art/bg_'+(n==='arena'?'arena_release':n)+'.webp';
        }));
      }
      return bgLoads.get(n);
    }));
  }
  function fromImage(n,W,H,pal,amb){const im=BGIMG[n];if(!im)return null;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
    const s=Math.max(W/im.width,H/im.height);const w=im.width*s,h=im.height*s;g.drawImage(im,(W-w)/2,(H-h)/2,w,h);c.pal=pal;c.hz=Math.round(H*.36);c.amb=amb;return c}
  // battle location by type
  function render(type,W,H){
    const PALS={rift_battle:[{n1:'#b45cff',n2:'#3ad1ff'},'cave'],guild_boss:[{n1:'#ff3d8a',n2:'#b45cff'},'tower'],worldboss:[{n1:'#ff3d5a',n2:'#b45cff'},'cave'],ch_core:[{n1:'#d06bff',n2:'#ff3d8a'},'cave'],ch_lab:[{n1:'#5aff8a',n2:'#b45cff'},'cave'],ch_roof:[{n1:'#ff3d8a',n2:'#3ad1ff'},'tower'],ch_docks:[{n1:'#3ad1ff',n2:'#b45cff'},'forest'],ch_metro:[{n1:'#b45cff',n2:'#3ad1ff'},'tower'],ch_market:[{n1:'#b45cff',n2:'#ffb020'},'forest'],forest:[{n1:'#7affd8',n2:'#ffb0e8'},'forest'],town:[{n1:'#ff3d8a',n2:'#3ad1ff'},'forest'],tower:[{n1:'#b45cff',n2:'#ffffff'},'tower'],cave:[{n1:'#ff3d5a',n2:'#ffb020'},'cave'],arena:[{n1:'#ffb020',n2:'#ff3d5a'},'cave'],camp:[{n1:'#ff9a3a',n2:'#ffd84a'},'forest']};
    if(BGIMG[type]&&PALS[type]){const im=fromImage(type,W,H,PALS[type][0],PALS[type][1]);if(im)return im}
    const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
    const g=canvas.getContext('2d'),floor=g.createLinearGradient(0,0,0,H);
    floor.addColorStop(0,'#2b1849');floor.addColorStop(.45,'#19102f');floor.addColorStop(1,'#0c091b');
    g.fillStyle=floor;g.fillRect(0,0,W,H);
    [canvas.pal,canvas.amb]=PALS[type]||[{n1:'#b45cff',n2:'#3ad1ff'},'cave'];
    canvas.hz=Math.round(H*.36);
    return canvas;
  }
  return{render,loadBgs,fromImage,BGIMG,makeRifts,drawRifts,ambient,forest,tower,cave};
})();
// ===== CITY: hand-drawn neon town with real buildings =====
const CITY=(()=>{
  const glow=(g,x,y,r,c,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1};
  let TOP=0;function setTop(v){TOP=v}
  // city art: fit to width under the top bar; cover only when the screen is shorter than the art
  function fit(W,H){const im=LOC.BGIMG.city;let s=W/im.width;const avail=H-TOP;if(im.height*s>=avail){s=Math.max(W/im.width,avail/im.height)}return{s,x0:(W-im.width*s)/2,y0:TOP}}
  function render(W,H){
    if(LOC.BGIMG.city){const im=LOC.BGIMG.city;const f=fit(W,H);const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
      const w=im.width*f.s,h=im.height*f.s;
      if(f.y0>0)g.drawImage(im,0,0,im.width,8,f.x0,0,w,f.y0+2);
      const yb=f.y0+h;if(yb<H){const sh=Math.round(im.height*.12);g.save();g.translate(0,2*yb);g.scale(1,-1);g.drawImage(im,0,im.height-sh,im.width,sh,f.x0,yb-sh*f.s,w,sh*f.s);g.restore();const gr=g.createLinearGradient(0,yb-20,0,H);gr.addColorStop(0,'rgba(42,24,12,0)');gr.addColorStop(1,'rgba(42,24,12,.9)');g.fillStyle=gr;g.fillRect(0,yb-20,W,H-yb+20)}
      g.drawImage(im,f.x0,f.y0,w,h);c.pal={n1:'#ff3d8a',n2:'#3ad1ff'};c.hz=Math.round(H*.36);return c}
    const c=document.createElement('canvas');c.width=W;c.height=H;
    const g=c.getContext('2d'),shade=g.createLinearGradient(0,0,0,H);
    shade.addColorStop(0,'#2a1746');shade.addColorStop(1,'#100a20');
    g.fillStyle=shade;g.fillRect(0,0,W,H);return c;
  }
  function mapPt(fx,fy,W,H){const im=LOC.BGIMG.city;const f=fit(W,H);return[(f.x0+fx*im.width*f.s)/W,(f.y0+fy*im.height*f.s)/H]}
  // building hit boxes in painted image fractions [x0,y0,x1,y1] and sign anchor [x,y]
  const BLD={tower:{r:[.04,0,.28,.27],s:[.25,.115]},summon:{r:[.31,.05,.67,.33],s:[.6,.18]},arena:{r:[.7,.14,1,.29],s:[.945,.168]},
    guild:{r:[0,.29,.33,.45],s:[.28,.365]},sprites:{r:[.63,.31,1,.45],s:[.915,.41]},shop:{r:[0,.5,.3,.63],s:[.23,.545]},camp:{r:[.63,.5,1,.63],s:[.915,.545]}};
  function toScr(fx,fy,W,H){if(!LOC.BGIMG.city)return[fx,fy];return mapPt(fx,fy,W,H)}
  function hit(fx,fy,W,H){if(!LOC.BGIMG.city)return null;let best=null,ba=1e9;for(const k in BLD){const r=BLD[k].r;const[a0,b0]=toScr(r[0],r[1],W,H),[a1,b1]=toScr(r[2],r[3],W,H);
    if(fx>=a0&&fx<=a1&&fy>=b0&&fy<=b1){const ar=(a1-a0)*(b1-b0);if(ar<ba){ba=ar;best=k}}}return best}
  // signs are painted in the city art; only notification badges are drawn on top
  function drawSigns(g,W,H,t,st){const k=W/400;if(!LOC.BGIMG.city||!st.dots)return;
    for(const key in BLD){if(!st.dots[key])continue;const[sx,sy]=toScr(...BLD[key].s,W,H);const X=Math.min(W-8*k,Math.max(8*k,sx*W)),Y=sy*H,p=1+.15*Math.sin(t/200);
      g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=4*k;g.fillStyle='#ff2a4a';g.strokeStyle='#fff';g.lineWidth=1.8*k;g.beginPath();g.arc(X,Y,6*k*p,0,7);g.fill();g.shadowBlur=0;g.stroke();
      g.fillStyle='#fff';g.font=`900 ${8*k}px Manrope,system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText('!',X,Y+.5*k);g.restore()}}
  function drawPress(g,W,H,t,st,base){const p=st.press||(st.fire&&t-st.fire.t0<350?st.fire:null);if(!p)return;const r=BLD[p.k].r;const[a0,b0]=toScr(r[0],r[1],W,H),[a1,b1]=toScr(r[2],r[3],W,H);
    const x=a0*W,y=b0*H,w=(a1-a0)*W,h=(b1-b0)*H;const e=st.press?.35:.35*(1-(t-p.t0)/350);
    g.save();g.beginPath();g.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,7);g.clip();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,e);g.drawImage(base,x,y,w,h,x,y,w,h);g.restore()}
  function animate(g,W,H,t){
    const k=W/400;
    if(LOC.BGIMG.city){const [px,py]=mapPt(.5,.27,W,H);g.save();g.globalCompositeOperation='lighter';glow(g,px*W,py*H,(60+8*Math.sin(t/300))*k,'#ff3d8a',.35);for(let i=0;i<10;i++){const a=t/600+i*.63;glow(g,px*W+Math.cos(a)*22*k,py*H+Math.sin(a)*30*k,4*k,i%2?'#ff3d8a':'#3ad1ff')}
      const [fx,fy]=mapPt(.5,.42,W,H);for(let i=0;i<8;i++){const f=((t/900)+i/8)%1;glow(g,fx*W+Math.cos(i)*f*22*k,fy*H-Math.sin(f*Math.PI)*20*k+f*10*k,3*k,'#9ff3ff',.8*(1-f))}g.restore();return}
  }
  return{render,animate,hit,drawSigns,drawPress,setTop,mapPt};
})();
// ===== RIG: cut-out skeletal animation for heroes with parts sheets =====
const RIG=(()=>{
  // node: [name, img|null, pivotX, pivotY, parent, atX, atY, z, scale]
  const DEFS={
    astra:{h:1200,foot:420,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['cape','cape',267,30,'torso',0,-200,0],
      ['hairB','hair',279,276,'head',0,0,1,1.25],
      ['legR','legR',60,14,'root',-62,-8,2],
      ['legL','legL',69,14,'root',62,-8,2.1],
      ['skirt','skirt',133,14,'root',0,-30,4],
      ['torso','torso',118,226,'root',0,-14,5],
      ['staff','staff',112,470,'handR',-6,6,11.5],
      ['armR','armR',128,20,'torso',-86,-190,7],
      ['armL','armL',30,20,'torso',88,-190,7],
      ['handR','handR',26,14,'armR',-72,226,8],
      ['handL','handL',40,14,'armL',70,226,8],
      ['head',null,0,0,'torso',0,-214,9],
      ['face','face0',93,186,'head',0,0,10,1.25],
      ['hairF','hair',279,276,'head',0,0,11,1.25],
      ['halo','halo',196,70,'head',0,-380,12,1],
    ],front:{hairF:[[0,0,436,292],[0,292,150,260],[400,292,40,260]]},faces:['face0','face1','face2'],fly:true},
    kairos:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['clock','clock',134,137,'torso',0,-170,-1,1.6],
      ['wingL','wingL',210,50,'torso',-20,-205,0],
      ['wingR','wingR',15,50,'torso',20,-205,0.1],
      ['cape','cape',271,20,'torso',0,-245,0.5],
      ['legR','legR',43,10,'root',-45,-315,2],
      ['legL','legL',45,10,'root',45,-306,2.1],
      ['skirt','skirt',192,10,'root',0,-560,3],
      ['torso','torso',147,262,'root',0,-548,5],
      ['armR','armR',150,20,'torso',-100,-235,7],
      ['armL','armL',40,20,'torso',100,-235,7],
      ['handR',null,0,0,'armR',-128,272,7],
      ['handL',null,0,0,'armL',130,272,7],
      ['staff','staff',62,100,'handR',0,0,8],
      ['head',null,0,0,'torso',0,-255,9],
      ['hairB','hair',208,318,'head',0,0,8.5],
      ['face','face0',86,168,'head',0,0,9.5,.92],
      ['hairF','hairF',208,318,'head',0,0,10],
    ],faces:['face0','face1','face2'],fly:true},
    kairos_b:{h:1460,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['clock','clock',189,149,'torso',0,-200,-1,1.4],
      ['staff','staff',86,130,'handR',0,0,1],
      ['legR','legR',68,10,'root',-60,-420,2],
      ['legL','legL',74,10,'root',60,-416,2.1],
      ['skirt','skirt',314,15,'root',0,-700,3],
      ['armR','armR',150,25,'torso',-120,-280,4],
      ['armL','armL',55,25,'torso',120,-280,4],
      ['handR',null,0,0,'armR',-110,320,4],
      ['handL',null,0,0,'armL',115,320,4],
      ['torso','torso',180,305,'root',0,-690,5],
      ['wingL','wingL',180,60,'torso',-30,-250,8],
      ['wingR','wingR',10,60,'torso',30,-250,8.1],
      ['head',null,0,0,'torso',0,-300,9],
      ['hairB','hair',168,300,'head',0,0,9],
    ],faces:[]},
    volta:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['legR','legR',125,15,'root',-62,-500,2],
      ['legL','legL',72,15,'root',62,-500,2.1],
      ['torso','torso',195,290,'root',0,-500,3],
      ['armR','armR',125,15,'torso',-110,-235,7],
      ['armL','armL',65,15,'torso',80,-245,7],
      ['handR','handR',54,15,'armR',-80,210,7.5],
      ['handL','handL',55,10,'armL',75,220,7.5],
      ['staff','staff',110,330,'handR',0,60,8],
      ['head',null,0,0,'torso',0,-285,9],
      ['face','face0',106,212,'head',0,0,9.5,.9],
      ['hairF','hair',277,330,'head',0,4,10],
    ],faces:['face0','face1','face2']},
    volta_b:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',110,330,'handR',0,60,1],
      ['legR','legR',78,10,'root',-55,-455,2],
      ['legL','legL',78,10,'root',55,-455,2.1],
      ['skirt','skirt',142,10,'root',0,-540,4],
      ['armR','armR',150,15,'torso',-110,-300,4.5],
      ['armL','armL',55,15,'torso',110,-300,4.5],
      ['handR','handR',44,10,'armR',-105,215,4.6],
      ['handL','handL',46,10,'armL',105,220,4.6],
      ['torso','torso',165,380,'root',0,-470,5],
      ['head',null,0,0,'torso',0,-370,9],
      ['hairB','hair',290,330,'head',0,0,9],
    ],faces:[]},
    phoenix:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['wingL','wingL',395,90,'torso',-30,-185,0],
      ['wingR','wingR',12,90,'torso',30,-185,0.1],
      ['cape','cape',231,15,'torso',0,-10,0.5,.85],
      ['legR','legR',60,10,'root',-50,-366,2],
      ['legL','legL',60,10,'root',50,-361,2.1],
      ['skirt','skirt',178,15,'root',0,-440,3],
      ['torso','torso',95,230,'root',0,-425,5],
      ['armR','armR',140,25,'torso',-70,-195,7],
      ['armL','armL',45,25,'torso',70,-195,7],
      ['handR',null,0,0,'armR',-115,250,7],
      ['handL',null,0,0,'armL',115,250,7],
      ['staff','staff',120,150,'handL',10,30,8,.7],
      ['head',null,0,0,'torso',0,-215,9],
      ['face','face0',90,180,'head',0,0,9.5,.95],
      ['hairF','hair',204,320,'head',0,8,10],
    ],faces:['face0','face1','face2'],fly:true},
    phoenix_b:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['legR','legR',65,10,'root',-50,-379,2],
      ['legL','legL',58,10,'root',50,-378,2.1],
      ['skirt','skirt',188,15,'root',0,-455,3],
      ['armR','armR',140,25,'torso',-80,-225,4],
      ['armL','armL',35,25,'torso',80,-225,4],
      ['handR',null,0,0,'armR',-110,250,4],
      ['handL',null,0,0,'armL',115,250,4],
      ['staff','staff',125,140,'handL',10,30,4.2,.7],
      ['torso','torso',111,260,'root',0,-440,5],
      ['cape','cape',226,15,'torso',0,-225,6,.85],
      ['wingL','wingL',380,90,'torso',-25,-200,7],
      ['wingR','wingR',12,90,'torso',25,-200,7.1],
      ['head',null,0,0,'torso',0,-255,9],
      ['hairB','hair',211,300,'head',0,0,9],
    ],faces:[]},
    glitch:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['cape','cape',234,30,'torso',0,-200,0,.8],
      ['legR','legR',70,10,'root',-48,-395,2],
      ['legL','legL',68,10,'root',48,-396,2.1],
      ['skirt','skirt',195,15,'root',0,-470,3],
      ['torso','torso',75,210,'root',0,-445,5],
      ['armR','armR',140,30,'torso',-50,-180,7],
      ['armL','armL',25,30,'torso',50,-180,7],
      ['handR',null,0,0,'armR',-110,225,7],
      ['handL',null,0,0,'armL',110,225,7],
      ['staff','staff',109,420,'handR',0,0,7.5,.9],
      ['head',null,0,0,'torso',0,-200,9],
      ['face','face0',77,160,'head',0,0,9.5,1.15],
      ['hairF','hair',190,310,'head',0,10,10,1.1],
    ],faces:['face0','face1','face2']},
    glitch_b:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',125,420,'handR',0,0,1,.9],
      ['legR','legR',65,10,'root',-48,-353,2],
      ['legL','legL',66,10,'root',48,-351,2.1],
      ['skirt','skirt',198,15,'root',0,-430,3],
      ['armR','armR',200,30,'torso',-50,-210,4],
      ['armL','armL',45,30,'torso',50,-210,4],
      ['handR',null,0,0,'armR',-150,260,4],
      ['handL',null,0,0,'armL',150,260,4],
      ['torso','torso',90,250,'root',0,-415,5],
      ['cape','cape',271,30,'torso',0,-215,6,.75],
      ['head',null,0,0,'torso',0,-235,9],
      ['hairB','hair',276,350,'head',0,0,9,.82],
    ],faces:[]},
    pyro:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['cape','cape',217,15,'torso',0,-215,0,.8],
      ['legR','legR',78,10,'root',-45,-353,2],
      ['legL','legL',62,10,'root',45,-351,2.1],
      ['skirt','skirt',116,10,'root',0,-430,3],
      ['torso','torso',143,270,'root',0,-410,5],
      ['armR','armR',120,25,'torso',-85,-210,7],
      ['armL','armL',30,25,'torso',85,-210,7],
      ['handR',null,0,0,'armR',-75,250,7],
      ['handL',null,0,0,'armL',80,250,7],
      ['staff','staff',109,560,'handR',0,0,7.5],
      ['head',null,0,0,'torso',0,-255,9],
      ['face','face0',77,160,'head',0,0,9.5,1.05],
      ['hairF','hair',172,300,'head',0,0,10,1.1],
    ],faces:['face0','face1','face2']},
    pyro_b:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',122,620,'handR',0,0,1],
      ['legR','legR',75,10,'root',-45,-383,2],
      ['legL','legL',58,10,'root',45,-380,2.1],
      ['skirt','skirt',124,10,'root',0,-455,3],
      ['armR','armR',130,25,'torso',-90,-235,4],
      ['armL','armL',35,25,'torso',90,-235,4],
      ['handR',null,0,0,'armR',-85,260,4],
      ['handL',null,0,0,'armL',90,260,4],
      ['torso','torso',143,300,'root',0,-440,5],
      ['cape','cape',190,15,'torso',0,-240,6,.9],
      ['head',null,0,0,'torso',0,-280,9],
      ['hairB','hair',242,330,'head',0,0,9,.95],
    ],faces:[]},
    bastion:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['cape','cape',190,20,'torso',0,-225,0,.8],
      ['legR','legR',80,10,'root',-55,-390,2],
      ['legL','legL',80,10,'root',55,-390,2.1],
      ['torso','torso',145,260,'root',0,-380,5],
      ['armR','armR',120,25,'torso',-90,-210,6],
      ['armL','armL',35,25,'torso',90,-210,6],
      ['handR',null,0,0,'armR',-75,215,6],
      ['handL',null,0,0,'armL',80,215,6],
      ['staff','staff',60,330,'handR',0,0,6.5],
      ['shield','shield',120,170,'handL',10,0,8,.85],
      ['head',null,0,0,'torso',0,-245,9],
      ['face','face0',68,148,'head',0,0,9.5,1.05],
      ['hairF','hair',150,210,'head',0,0,10,1.05],
    ],faces:['face0','face1','face2']},
    bastion_b:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',60,330,'handR',0,0,1],
      ['shield','shield',120,170,'handL',-10,0,1.2,.85],
      ['legR','legR',83,10,'root',-55,-470,2],
      ['legL','legL',85,10,'root',55,-466,2.1],
      ['armR','armR',100,25,'torso',-100,-240,4],
      ['armL','armL',30,25,'torso',100,-240,4],
      ['handR',null,0,0,'armR',-75,250,4],
      ['handL',null,0,0,'armL',80,250,4],
      ['torso','torso',148,300,'root',0,-460,5],
      ['cape','cape',251,20,'torso',0,-250,6,.72],
      ['head',null,0,0,'torso',0,-280,9],
      ['hairB','hair',177,280,'head',0,0,9],
    ],faces:[]},
    nyx:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['cape','cape',223,20,'torso',0,-195,0,.75],
      ['legR','legR',72,10,'root',-42,-337,2],
      ['legL','legL',68,10,'root',42,-337,2.1],
      ['skirt','skirt',119,15,'root',0,-445,3],
      ['torso','torso',80,215,'root',0,-430,5],
      ['armR','armR',150,25,'torso',-55,-185,7],
      ['armL','armL',25,25,'torso',55,-185,7],
      ['handR',null,0,0,'armR',-135,250,7],
      ['handL',null,0,0,'armL',115,250,7],
      ['staff','staff',33,60,'handR',0,0,7.5,1.1],
      ['staff2','staff',33,60,'handL',0,0,7.5,1.1],
      ['head',null,0,0,'torso',0,-232,9],
      ['face','face0',68,150,'head',0,0,9.5,1.05],
      ['hairF','hair',172,265,'head',0,0,10,1.05],
    ],faces:['face0','face1','face2']},
    nyx_b:{h:1200,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',41,70,'handR',0,0,1,1.1],
      ['staff2','staff',41,70,'handL',0,0,1,1.1],
      ['legR','legR',72,10,'root',-42,-353,2],
      ['legL','legL',68,10,'root',42,-352,2.1],
      ['skirt','skirt',157,15,'root',0,-455,3],
      ['armR','armR',115,25,'torso',-60,-235,4],
      ['armL','armL',30,25,'torso',60,-235,4],
      ['handR',null,0,0,'armR',-90,240,4],
      ['handL',null,0,0,'armL',95,240,4],
      ['torso','torso',102,260,'root',0,-440,5],
      ['cape','cape',246,20,'torso',0,-215,6,.72],
      ['head',null,0,0,'torso',0,-245,9],
      ['hairB','hair',190,310,'head',0,0,9,.9],
    ],faces:[]},
    lyra:{h:1000,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['hairB','hairB',213,40,'head',0,-160,0.5,.95],
      ['legR','legR',52,10,'root',-30,-361,2],
      ['legL','legL',52,10,'root',30,-362,2.1],
      ['torso','torso',153,225,'root',0,-345,5],
      ['bow','bow',128,40,'torso',40,-70,5.5,.55],
      ['armR','armR',36,12,'torso',-62,-185,6],
      ['armL','armL',44,12,'torso',62,-185,6],
      ['foreR','foreR',140,10,'armR',0,110,6.2],
      ['foreL','foreL',15,10,'armL',0,110,6.2],
      ['handR',null,0,0,'foreR',-120,100,6.3],
      ['staff','staff',85,170,'handR',0,0,6.5,.9],
      ['head',null,0,0,'torso',0,-210,9],
      ['face','face0',64,120,'head',0,0,9.5,1.05],
      ['hairF','hair',142,250,'head',0,0,10],
    ],faces:['face0','face1','face2']},
    lyra_b:{h:1000,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',85,170,'handR',0,0,1,.9],
      ['legR','legR',52,10,'root',-30,-329,2],
      ['legL','legL',52,10,'root',30,-330,2.1],
      ['armR','armR',44,12,'torso',-62,-200,4],
      ['armL','armL',44,12,'torso',62,-200,4],
      ['handR',null,0,0,'armR',-10,180,4],
      ['foreL','foreL',15,10,'armL',0,110,4.2],
      ['torso','torso',137,215,'root',0,-315,5],
      ['bow','bow',189,40,'torso',0,-95,5.5,.6],
      ['head',null,0,0,'torso',0,-205,9],
      ['hairL','hairL',213,40,'head',0,-150,8.5,.9],
      ['hairB','hair',162,240,'head',0,0,9],
    ],faces:[]},
    rain:{h:1000,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['tail','tail',270,40,'torso',40,-250,0,.9],
      ['legR','legR',58,10,'root',-45,-372,2],
      ['legL','legL',58,10,'root',45,-371,2.1],
      ['cape','cape',213,20,'torso',0,-70,3,.85],
      ['torso','torso',113,250,'root',0,-345,5],
      ['scarf','scarf',104,60,'torso',0,-240,5.5,.95],
      ['armR','foreR',110,12,'torso',-85,-225,6],
      ['armL','foreL',32,12,'torso',85,-225,6],
      ['slvR','armR',60,15,'armR',-5,-5,6.2,.85],
      ['slvL','armL',50,15,'armL',5,-5,6.2,.85],
      ['handR',null,0,0,'armR',-70,235,6.3],
      ['staff','staff',165,360,'handR',0,0,6.5,.9],
      ['head',null,0,0,'torso',0,-245,9],
      ['hairF','head',152,250,'head',0,0,10],
    ],faces:[]},
    rain_b:{h:1000,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',165,360,'handR',0,0,1,.9],
      ['legR','legR',58,10,'root',-45,-372,2],
      ['legL','legL',58,10,'root',45,-371,2.1],
      ['armR','foreL',32,12,'torso',-85,-225,4],
      ['armL','foreR',110,12,'torso',85,-225,4],
      ['handR',null,0,0,'armR',70,235,4],
      ['torso','torso',112,250,'root',0,-345,5],
      ['cape','cape',222,20,'torso',0,-70,5.5,.85],
      ['slvR','armR',55,15,'armR',5,-5,5.6,.85],
      ['scarf','scarf',110,50,'torso',0,-240,6,.95],
      ['tail','tail',20,40,'torso',-30,-235,6.5,.9],
      ['head',null,0,0,'torso',0,-245,9],
      ['hairB','head',150,245,'head',0,0,9],
    ],faces:[]},
    murr:{h:1000,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['tail','tail',20,20,'root',60,-420,0,.9],
      ['legR','legR',66,10,'root',-55,-343,2],
      ['legL','legL',65,10,'root',55,-343,2.1],
      ['torso','torso',139,290,'root',0,-330,5],
      ['scarf','scarf',100,40,'torso',0,-290,5.5,.95],
      ['armR','foreR',48,12,'torso',-100,-250,6],
      ['armL','armL',45,12,'torso',100,-250,6],
      ['slvR','slvR',65,20,'armR',0,-15,6.2,.75],
      ['handR',null,0,0,'armR',0,200,6.3],
      ['staff','staff',95,330,'handR',0,0,6.5,.85],
      ['head',null,0,0,'torso',0,-280,9],
      ['face','face0',75,140,'head',0,0,9.5,1.1],
      ['hairF','hair',160,270,'head',0,0,10,1.05],
    ],faces:['face0','face1','face2']},
    murr_b:{h:1000,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',95,330,'handR',0,0,1,.85],
      ['legR','legR',70,10,'root',-55,-343,2],
      ['legL','legL',69,10,'root',55,-344,2.1],
      ['armR','foreR',54,12,'torso',-100,-250,4],
      ['armL','armL',45,12,'torso',100,-250,4],
      ['handR',null,0,0,'armR',0,200,4],
      ['torso','torso',142,285,'root',0,-330,5],
      ['scarf','scarf',300,40,'torso',0,-285,5.5,.95],
      ['tail','tail',20,20,'root',-20,-380,6,.9],
      ['head',null,0,0,'torso',0,-270,9],
      ['hairB','hair',172,265,'head',0,0,9,1.05],
    ],faces:[]},
    grom:{h:1050,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['legR','legR',70,10,'root',-55,-391,2],
      ['legL','legL',69,10,'root',55,-391,2.1],
      ['skirt','skirt',137,15,'root',0,-390,3,.85],
      ['torso','torso',139,280,'root',0,-375,5],
      ['armR','armR',75,12,'torso',-100,-240,6],
      ['armL','armL',45,12,'torso',100,-240,6],
      ['slvR','slvR',95,30,'armR',-5,-10,6.2,.8],
      ['handL',null,0,0,'armL',10,190,6.3],
      ['shield','shield',128,260,'handL',20,0,8,.75],
      ['head',null,0,0,'torso',0,-270,9],
      ['face','face0',77,145,'head',0,0,9.5,1.05],
      ['hairF','hair',158,260,'head',0,0,10,1.05],
    ],faces:['face0','face1','face2']},
    grom_b:{h:1050,foot:0,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['shield','shield',128,260,'handR',-20,0,1,.75],
      ['legR','legR',70,10,'root',-55,-391,2],
      ['legL','legL',69,10,'root',55,-391,2.1],
      ['skirt','skirt',136,15,'root',0,-390,3,.85],
      ['armR','armR',45,12,'torso',-100,-240,4],
      ['armL','armL',75,12,'torso',100,-240,4],
      ['handR',null,0,0,'armR',-10,190,4],
      ['torso','torso',134,285,'root',0,-375,5],
      ['head',null,0,0,'torso',0,-265,9],
      ['hairB','hair',162,250,'head',0,0,9,1.05],
    ],faces:[]},
    astra_b:{h:1200,foot:420,nodes:[
      ['root',null,0,0,null,0,0,0],
      ['staff','staff',141,520,'handR',0,10,1],
      ['legR','legA',55,14,'root',-60,-8,2],
      ['legL','legB',55,14,'root',60,-8,2.1],
      ['skirt','skirt',157,14,'root',0,-30,3],
      ['torso','torso',112,262,'root',0,-14,4],
      ['armR','armA',95,25,'torso',-84,-205,5],
      ['armL','armB',70,25,'torso',84,-205,5],
      ['handR','handA',36,10,'armR',-38,273,5.5],
      ['handL','handB',38,10,'armL',48,273,5.5],
      ['cape','cape',293,30,'root',0,-40,6,.78],
      ['head',null,0,0,'torso',0,-214,7],
      ['crown','crown',165,190,'head',0,0,7.5,.95],
      ['hairB','hair',244,235,'head',0,0,8,.95],
      ['halo','halo',183,70,'head',0,-275,9],
    ],faces:[]},
  };
  // layouts: [row, startCol, frames, fps|null(one-shot by p)]
  const LAYOUT={
    walkrow:{idle:[0,0,6,7],walk:[1,0,6,10],run:[1,0,6,14],fly:[1,0,6,10],attack:[2,0,6],ult:[2,0,6],hit:[3,0,3],stun:[3,0,3],victory:[3,3,3,6],die:[3,2,1]},
    px:{idle:[0,0,6,7],walk:[1,0,6,10],run:[1,0,6,14],fly:[1,0,6,10],attack:[2,0,6],ult:[2,0,6],tap:[2,0,6],hit:[3,2,2],stun:[3,2,2,4],victory:[2,0,6],die:[3,4,2],block:[3,0,2]},
front2:{idle:[0,0,6,7],walk:[1,0,6,10],run:[1,0,6,14],fly:[1,0,6,10],attack:[2,0,6],ult:[2,0,6],tap:[3,0,6],hit:[0,0,6,7],stun:[0,0,6,4],victory:[3,0,6],die:[0,0,6,7]},
    front:{tap:[3,4,2,4],idle:[0,0,6,7],walk:[1,0,6,10],run:[1,0,6,14],fly:[1,0,6,10],attack:[2,0,6],ult:[2,0,6],hit:[3,0,2],stun:[3,2,2,5],victory:[3,4,2,4],die:[3,0,2]},
    battle:{idle:[0,0,6,7],walk:[0,0,6,10],run:[0,0,6,12],fly:[0,0,6,8],attack:[1,0,6],ult:[2,0,6],hit:[3,0,2],stun:[3,2,2,5],victory:[2,4,2,4],die:[3,4,2]},
  };
  const SPRITES_A={
    kairos_b:{src:'art/px/kairos.webp',cw:160,ch:160,sub:5,foot:[152.0, 150.0, 150.5, 150.0],cx:78.2,bodyH:143.5,lay:'px'},
    silas:{src:'art/px/silas.webp',cw:160,ch:160,sub:5,foot:[151.5, 139.0, 141.0, 139.0],cx:68.5,bodyH:146.5,lay:'px'},
    silas_b:{src:'art/px/silas.webp',cw:160,ch:160,sub:5,foot:[151.5, 139.0, 141.0, 139.0],cx:68.5,bodyH:146.5,lay:'px'},
    kairos:{src:'art/px/kairos.webp',cw:160,ch:160,sub:5,foot:[152.0, 150.0, 150.5, 150.0],cx:78.2,bodyH:143.5,lay:'px'},
    sol:{src:'art/spr30/sol.webp',cw:160,ch:160,sub:5,foot:[148.8,144.4,145.0,148.1],cx:86.9,bodyH:139.4,lay:'front2'},
    sol_b:{src:'art/spr30/sol_b.webp',cw:160,ch:160,sub:5,foot:[145.6,143.8,145.0,137.5],cx:91.9,bodyH:133.8,lay:'battle'},
    pixel:{src:'art/spr30/pixel.webp',cw:160,ch:160,sub:5,foot:[150.6,148.8,150.0,150.6],cx:90.6,bodyH:145.6,lay:'front2'},
    pixel_b:{src:'art/spr30/pixel_b.webp',cw:160,ch:160,sub:5,foot:[148.8,148.1,145.0,146.2],cx:95.0,bodyH:136.9,lay:'battle'},
    scrap_b:{src:'art/spr30/scrap_b.webp',cw:160,ch:160,sub:5,foot:[147.5,145.6,145.0,146.2],cx:88.8,bodyH:136.9,lay:'battle'},
    scrap:{src:'art/spr30/scrap.webp',cw:160,ch:160,sub:5,foot:[147.5,148.8,148.1,148.8],cx:96.2,bodyH:140.0,lay:'front2'},
    raven:{src:'art/spr30/raven.webp',cw:160,ch:160,sub:5,foot:[148.8,143.8,133.8,146.9],cx:98.8,bodyH:137.5,lay:'front2'},
    raven_b:{src:'art/spr30/raven_b.webp',cw:160,ch:160,sub:5,foot:[146.2,142.5,139.4,143.8],cx:89.4,bodyH:139.4,lay:'battle'},
    tesla:{src:'art/spr30/tesla.webp',cw:160,ch:160,sub:5,foot:[150.0,145.0,148.1,150.6],cx:91.2,bodyH:143.8,lay:'front2'},
    tesla_b:{src:'art/spr30/tesla_b.webp',cw:160,ch:160,sub:5,foot:[149.4,147.5,146.9,148.1],cx:94.4,bodyH:138.8,lay:'battle'},
    zhar:{src:'art/spr30/zhar.webp',cw:160,ch:160,sub:5,foot:[151.9,148.8,150.0,151.9],cx:94.4,bodyH:144.4,lay:'front2'},
    zhar_b:{src:'art/spr30/zhar_b.webp',cw:160,ch:160,sub:5,foot:[149.4,144.4,149.4,148.1],cx:105.0,bodyH:137.5,lay:'battle'},
    mila:{src:'art/spr30/mila.webp',cw:160,ch:160,sub:5,foot:[150.0,148.1,141.9,147.5],cx:86.2,bodyH:143.1,lay:'front2'},
    mila_b:{src:'art/spr30/mila_b.webp',cw:160,ch:160,sub:5,foot:[150.6,147.5,146.2,148.1],cx:92.5,bodyH:143.1,lay:'battle'},
    cipher:{src:'art/spr30/cipher.webp',cw:160,ch:160,sub:5,foot:[148.8,147.5,146.9,148.8],cx:88.8,bodyH:142.5,lay:'front2'},
    cipher_b:{src:'art/spr30/cipher_b.webp',cw:160,ch:160,sub:5,foot:[150.0,149.4,149.4,149.4],cx:88.8,bodyH:141.2,lay:'battle'},
    grom_b:{src:'art/px/grom.webp',cw:160,ch:160,sub:5,foot:[150.0, 133.5, 141.0, 139.0],cx:70.0,bodyH:144.5,lay:'px'},
    grom:{src:'art/px/grom.webp',cw:160,ch:160,sub:5,foot:[150.0, 133.5, 141.0, 139.0],cx:70.0,bodyH:144.5,lay:'px'},
    murr:{src:'art/px/murr.webp',cw:160,ch:160,sub:5,foot:[153.0, 142.5, 142.5, 144.0],cx:83.5,bodyH:147.0,lay:'px'},
    murr_b:{src:'art/px/murr.webp',cw:160,ch:160,sub:5,foot:[153.0, 142.5, 142.5, 144.0],cx:83.5,bodyH:147.0,lay:'px'},
    rain:{src:'art/px/rain.webp',cw:160,ch:160,sub:5,foot:[147.0, 144.0, 145.0, 139.5],cx:81.5,bodyH:138.0,lay:'px'},
    rain_b:{src:'art/px/rain.webp',cw:160,ch:160,sub:5,foot:[147.0, 144.0, 145.0, 139.5],cx:81.5,bodyH:138.0,lay:'px'},
    lyra:{src:'art/px/lyra.webp',cw:160,ch:160,sub:5,foot:[150.0, 143.0, 147.5, 143.0],cx:72.8,bodyH:139.0,lay:'px'},
    lyra_b:{src:'art/px/lyra.webp',cw:160,ch:160,sub:5,foot:[150.0, 143.0, 147.5, 143.0],cx:72.8,bodyH:139.0,lay:'px'},
    nyx_b:{src:'art/px/nyx.webp',cw:160,ch:160,sub:5,foot:[145.0, 135.5, 143.5, 143.5],cx:73.5,bodyH:133.0,lay:'px'},
    nyx:{src:'art/px/nyx.webp',cw:160,ch:160,sub:5,foot:[145.0, 135.5, 143.5, 143.5],cx:73.5,bodyH:133.0,lay:'px'},
    bastion:{src:'art/px/bastion.webp',cw:160,ch:160,sub:5,foot:[149.0, 139.0, 142.0, 143.0],cx:78.8,bodyH:142.0,lay:'px'},
    bastion_b:{src:'art/px/bastion.webp',cw:160,ch:160,sub:5,foot:[149.0, 139.0, 142.0, 143.0],cx:78.8,bodyH:142.0,lay:'px'},
    pyro:{src:'art/px/pyro.webp',cw:160,ch:160,sub:5,foot:[141.5, 130.0, 131.5, 132.5],cx:83.0,bodyH:129.0,lay:'px'},
    pyro_b:{src:'art/px/pyro.webp',cw:160,ch:160,sub:5,foot:[141.5, 130.0, 131.5, 132.5],cx:83.0,bodyH:129.0,lay:'px'},
    glitch_b:{src:'art/px/glitch.webp',cw:160,ch:160,sub:5,foot:[151.0, 147.0, 147.0, 141.0],cx:83.8,bodyH:145.0,lay:'px'},
    glitch:{src:'art/px/glitch.webp',cw:160,ch:160,sub:5,foot:[151.0, 147.0, 147.0, 141.0],cx:83.8,bodyH:145.0,lay:'px'},
    phoenix:{src:'art/px/phoenix.webp',cw:160,ch:160,sub:5,foot:[150.0, 144.0, 143.0, 139.0],cx:76.5,bodyH:133.0,lay:'px'},
    volta:{src:'art/px/volta.webp',cw:160,ch:160,sub:5,foot:[152.0, 149.0, 148.0, 137.5],cx:81.5,bodyH:144.0,lay:'px'},
    astra:{src:'art/px/astra.webp',cw:160,ch:160,sub:5,foot:[150.0, 149.5, 150.0, 144.5],cx:83.5,bodyH:142.5,lay:'px'},
    phoenix_b:{src:'art/px/phoenix.webp',cw:160,ch:160,sub:5,foot:[150.0, 144.0, 143.0, 139.0],cx:76.5,bodyH:133.0,lay:'px'},
    volta_b:{src:'art/px/volta.webp',cw:160,ch:160,sub:5,foot:[152.0, 149.0, 148.0, 137.5],cx:81.5,bodyH:144.0,lay:'px'},
    astra_b:{src:'art/px/astra.webp',cw:160,ch:160,sub:5,foot:[150.0, 149.5, 150.0, 144.5],cx:83.5,bodyH:142.5,lay:'px'},
  };const SIMG={};
  const skey=id=>SPRITES_A[id]?id:(SPRITES_A[id.replace(/_b$/,'')]?id.replace(/_b$/,''):null);
  function sload(id){const d=SPRITES_A[id];if(!d)return null;if(d.p)return d.p;d.p=new Promise(res=>{const im=new Image();im.onload=()=>{SIMG[id]=im;res()};im.onerror=res;im.src=d.src});return d.p}
  function sdraw(g,id,anim,t,p,x,y,height,flip){const d=SPRITES_A[id],im=SIMG[id];if(!im)return false;
    const L=LAYOUT[d.lay];const m=L[anim]||L.idle;const[row,c0,n,fps]=m;const ph=t/1000;const SB=d.sub||1;
    const f=fps?c0*SB+Math.floor(ph*fps*SB)%(n*SB):c0*SB+Math.min(n*SB-1,Math.floor((p||0)*n*SB));
    const k=height/d.bodyH;g.save();g.translate(x,y);if(flip)g.scale(-1,1);
    if(anim==='die'&&p>.5){g.globalAlpha*=Math.max(0,1-(p-.5)*2)}
    if(anim==='ult'&&d.lay!=='battle'){const e=Math.sin(Math.min(1,p||0)*Math.PI);g.translate(0,-50*k*e);g.shadowColor='#9ff3ff';g.shadowBlur=30*e}
    // smooth 60fps: blend into the next frame during the last part of each frame (loops only) + subtle breathing
    const draw1=(fi,a)=>{const a0=g.globalAlpha;g.globalAlpha=a0*a;g.drawImage(im,fi*d.cw,row*d.ch,d.cw,d.ch,-d.cx*k,-d.foot[row]*k,d.cw*k,d.ch*k);g.globalAlpha=a0};
    if(fps&&(anim==='idle'||anim==='fly')){const b=1+Math.sin(ph*2.2)*.008;g.scale(1/b*1.0,b)}
    if(fps&&SB===1){const fr=(ph*fps)%1,nf=c0+(Math.floor(ph*fps)+1)%n;if(fr>.6){const w=(fr-.6)/.4;draw1(f,1);draw1(nf,w)}else draw1(f,1)}else draw1(f,1);
    g.restore();return true}
  const IMGS={};const READY={};
  function load(id){const sk=skey(id);if(sk)return sload(sk);if(READY[id])return READY[id];const d=DEFS[id];if(!d)return null;const names=new Set(d.nodes.map(n=>n[1]).filter(Boolean));d.faces.forEach(f=>names.add(f));
    READY[id]=Promise.all([...names].map(n=>new Promise(res=>{const im=new Image();im.onload=()=>{IMGS[id+':'+n]=im;res()};im.onerror=res;im.src='art/rig/'+id+'/'+n+'.webp'})));return READY[id]}
  const has=id=>!!DEFS[id]||!!skey(id);
  const ok=id=>{const sk=skey(id);if(sk&&(SPRITES_A[id]||!DEFS[id]))return !!SIMG[sk];const d=DEFS[id];return d&&d.nodes.every(n=>!n[1]||IMGS[id+':'+n[1]])};
  // ---- poses ----
  const S=Math.sin,C=Math.cos;
  const ease=x=>x<0?0:x>1?1:x*x*(3-2*x), back=x=>{x=Math.max(0,Math.min(1,x));return 1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
  function pose(id,anim,t,p){ // t ms, p 0..1 progress for one-shot
    const r={},o={},s={},q={};const ph=t/1000;const d=DEFS[id]||{};
    // ---- idle: breathing + weight shift + secondary motion
    const br=S(ph*2.1),sw=S(ph*1.1);
    r.root=sw*.012;o.root=[sw*3,0];
    r.torso=br*.012;s.torso=[1-br*.006,1+br*.012];o.torso=[0,br*1.5];
    r.head=S(ph*1.3+.6)*.035;o.head=[0,br*1.2];
    r.armR=.1+S(ph*2.1-.5)*.04;r.armL=-.1-S(ph*2.1-.5)*.04;r.foreR=0;r.foreL=0;r.handR=0;r.handL=0;
    r.staff=-.3+S(ph*2.1-1)*.03;r.staff2=.3;r.shield=0;
    r.legR=.04-sw*.015;r.legL=-.04-sw*.015;
    r.cape=S(ph*1.9-1)*.035;r.hairB=S(ph*1.6-.8)*.035;r.hairL=S(ph*1.6-1.1)*.04;r.tail=S(ph*2.6)*.18;r.scarf=S(ph*2.2)*.03;r.bow=S(ph*2.4)*.04;
    o.halo=[0,S(ph*2.2)*9];r.wingL=S(ph*3)*.09;r.wingR=-S(ph*3)*.09;r.clock=ph*.8;q.face='face0';
    if(anim==='walk'||anim==='run'){
      const f=anim==='run'?2.4:1.6,c=ph*Math.PI*2*f,A=anim==='run'?1.5:1,sc=S(c),cc=C(c);
      r.legR=sc*.24*A;r.legL=-sc*.24*A;o.legR=[0,-Math.max(0,cc)*16*A];o.legL=[0,-Math.max(0,-cc)*16*A];
      s.legR=[1,1-Math.max(0,cc)*.05];s.legL=[1,1-Math.max(0,-cc)*.05];
      o.root=[0,-Math.abs(cc)*9*A+2];r.root=sc*.025;
      r.torso=.05*A+S(c+.4)*.025;s.torso=[1+(1-Math.abs(cc))*.012,1-(1-Math.abs(cc))*.02];o.torso=[0,(1-Math.abs(cc))*3];
      r.head=-S(c+.9)*.03-.02*A;
      r.armR=.08-sc*.24*A;r.armL=-.08-sc*.24*A;r.foreR=-.15-Math.max(0,-sc)*.25;r.foreL=.15+Math.max(0,sc)*.25;
      r.cape=-.1*A+S(2*c-.7)*.05;r.hairB=-.05*A+S(2*c-1)*.035;r.hairL=-.05+S(2*c-1.2)*.04;r.tail=S(c-1)*.3;r.scarf=-.08+S(2*c-.8)*.06;r.bow=S(2*c-.6)*.06;
      r.staff=-.3-sc*.12}
    if(anim==='fly'){const w=ph*3;r.legR=.2+S(w)*.08;r.legL=.06+S(w+1)*.08;r.armR=.45+S(w-.4)*.1;r.armL=-.45-S(w-.4)*.1;o.root=[0,S(w)*12];
      r.cape=-.3+S(w*2-.6)*.08;r.hairB=-.15+S(w-.8)*.05;r.torso=.1;r.wingL=S(ph*12)*.38;r.wingR=-S(ph*12)*.38;r.tail=S(w*2)*.25}
    if(anim==='attack'){ // anticipation -> strike (overshoot) -> recover
      const a=ease(p/.32),b=p<.32?0:back((p-.32)/.18),c=ease((p-.62)/.38);
      const wind=a*(1-c),hit=b*(1-c);
      r.armR=.1-2.3*wind+1.9*hit;r.foreR=-.5*wind+.2*hit;r.torso=-.12*wind+.18*hit;r.armL=-.1-.45*wind+.2*hit;
      r.staff=-.3-.6*wind+.5*hit;o.root=[-10*wind+18*hit,-4*hit];s.torso=[1+.03*hit,1-.03*hit];
      r.legR=-.14*hit;r.legL=.12*hit;r.cape=-.25*hit;r.hairB=-.12*hit;r.head=.06*wind-.05*hit;
      q.face=hit>.2?'face1':'face0'}
    if(anim==='ult'){const e=ease(p/.3)*(1-ease((p-.75)/.25));const w=S(ph*10)*e;
      r.armR=-2.5*e+.1;r.armL=2.5*e-.1;o.root=[0,-60*e+w*4];r.torso=-.08*e;r.cape=-.45*e+w*.05;r.hairB=-.22*e;r.legR=.18*e;r.legL=-.18*e;
      q.face='face1';o.halo=[0,-30*e];q.glow=e;r.staff=-.3-1.1*e;r.wingL=S(ph*14)*.45*e;r.wingR=-S(ph*14)*.45*e}
    if(anim==='hit'){const e=S(Math.min(1,p)*Math.PI)*(1-p*.3),j=S(p*30)*(1-p)*.04;
      r.torso=-.22*e+j;r.head=-.28*e;r.armR=.55*e+.1;r.armL=-.55*e-.1;o.root=[-16*e,2*e];s.torso=[1-.03*e,1+.02*e];r.cape=.2*e;q.face='face2'}
    if(anim==='victory'){const c=ph*Math.PI*2*1.2,j=Math.max(0,S(c));o.root=[0,-j*46];s.torso=[1+(1-j)*.04,1-(1-j)*.05];
      r.armR=-2.4-j*.3;r.armL=2.4+j*.3;r.legR=.2*j;r.legL=-.2*j;r.cape=-.2*j;r.hairB=-.1*j;q.face='face1'}
    if(anim==='die'){const e=ease(p);r.root=-1.45*e;o.root=[0,0];q.face='face2';q.alpha=1-Math.max(0,(p-.6)/.4)}
    if(anim==='sit'){r.legR=-1.3;r.legL=-1.2;o.root=[0,40];r.armR=.5;r.armL=-.5}
    return{r,o,s,q};
  }
  // ---- draw ----
  function draw(g,id,anim,t,p,x,y,height,flip,inst){
    const sk=skey(id);if(sk&&(SPRITES_A[id]||!DEFS[id]))return sdraw(g,sk,anim,t,p,x,y,height,flip);
    const d=DEFS[id];if(!ok(id))return false;const P=pose(id,anim,t,p||0);
    if(inst){const now=performance.now(),dt=Math.min(100,now-(inst.t||now));inst.t=now;const k2=inst.r?1-Math.exp(-dt/(anim==='attack'||anim==='hit'?35:110)):1;
      inst.r=inst.r||{};inst.o=inst.o||{};inst.s=inst.s||{};
      for(const n in P.r){const v=inst.r[n]??P.r[n];P.r[n]=inst.r[n]=v+(P.r[n]-v)*k2}
      for(const n in P.o){const v=inst.o[n]||P.o[n];P.o[n]=inst.o[n]=[v[0]+(P.o[n][0]-v[0])*k2,v[1]+(P.o[n][1]-v[1])*k2]}
      for(const n in P.s){const v=inst.s[n]||P.s[n];P.s[n]=inst.s[n]=[v[0]+(P.s[n][0]-v[0])*k2,v[1]+(P.s[n][1]-v[1])*k2]}}const k=height/d.h;y-=(d.foot||0)*k;
    const M={};const order=[];
    const BASE=g.getTransform();const byName={};d.nodes.forEach(n=>byName[n[0]]=n);
    const mat=name=>{if(M[name])return M[name];const n=byName[name];const[,img,px,py,parent,ax,ay]=n;const rot=(P.r[name]||0);const off=P.o[name]||[0,0];
      const sc=P.s[name];let m;if(!parent){m=BASE.translate(x,y).scale(flip?-k:k,k).translate(off[0],off[1]).rotate(rot*57.2958)}else{m=mat(parent).translate(ax+off[0],ay+off[1]).rotate(rot*57.2958)}if(sc)m=m.scale(sc[0],sc[1]);return M[name]=m};
    d.nodes.forEach(n=>{const[name,img,px,py,,,,z,sc]=n;const m=mat(name);if(img)order.push({name,img:name==='face'?P.q.face:img,px,py,z,sc:sc||1,m})});
    order.sort((a,b)=>a.z-b.z);
    g.save();if(P.q.alpha!=null)g.globalAlpha*=Math.max(0,P.q.alpha);
    order.forEach(it=>{const im=IMGS[id+':'+it.img];if(!im)return;if(it.name==='clock'){if(!P.q.glow)return;g.save();g.globalAlpha*=P.q.glow;g.setTransform(it.m.scale(it.sc,it.sc));g.drawImage(im,-it.px,-it.py);g.restore();return}g.setTransform(it.m.scale(it.sc,it.sc));
      const clip=d.front&&d.front[it.name];
      if(clip){g.save();g.beginPath();(Array.isArray(clip[0])?clip:[clip]).forEach(c=>g.rect(-it.px+c[0],-it.py+c[1],c[2],c[3]));g.clip();g.drawImage(im,-it.px,-it.py);g.restore()}
      else g.drawImage(im,-it.px,-it.py)});
    g.restore();
    if(P.q.glow){const rg=g.createRadialGradient(x,y-height*.5,0,x,y-height*.5,height*.6);rg.addColorStop(0,`rgba(255,220,120,${.22*P.q.glow})`);rg.addColorStop(1,'rgba(255,220,120,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=rg;g.fillRect(x-height,y-height*1.2,height*2,height*1.4);g.restore()}
    return true;
  }
  // The new sprites are isolated from the original art so both views can fall back independently.
  const MINI_IDS=new Set(['aurielle','lunelle','chrono','veira','astra','bastion','cipher','glitch','grom','kairos','lyra','mila','murr','nyx','phoenix','pixel','pyro','rain','raven','scrap','silas','sol','tesla','volta','zhar']);
  const MINI={}, MINI_PENDING={}, MINI_URL={};
  function loadMiniImage(src){
    return new Promise(resolve=>{
      const im=new Image();
      im.onload=()=>resolve(im);
      im.onerror=()=>resolve(null);
      im.src=src;
    });
  }
  function miniLoad(id){
    if(!MINI_IDS.has(id.replace(/_b$/,'')))return load(id);
    if(MINI_PENDING[id])return MINI_PENDING[id];
    return MINI_PENDING[id]=(async()=>{
      const hero=id.replace(/_b$/,'');
      const view=id===hero?'front':'back';
      const src=miniatureSource(hero,view);
      if(src){
        const sprite=await loadMiniImage(src);
        if(sprite){MINI[id]=sprite;MINI_URL[id]=src}
        else delete MINI_PENDING[id]
      }
    })();
  }
  function miniDraw(g,id,anim,t,p,x,y,height,flip,inst){
    const im=MINI[id];
    const useFrames=Boolean(inst?.view||inst?.profile);
    g.save();g.translate(x,y);
    if(flip)g.scale(-1,1);
    if(useFrames&&CombatAnimation.draw(g,id.replace(/_b$/,''),inst.view||'front',anim,t,p,height,undefined,inst.blend)){
      g.restore();
      return true;
    }
    if(!im){
      g.restore();
      return !MINI_IDS.has(id.replace(/_b$/,''))&&draw(g,id,anim,t,p,x,y,height,flip,inst);
    }
    const breath=Math.sin(t/450)*.012;
    const moving=anim==='walk'||anim==='run'||anim==='fly';
    const step=moving?Math.sin(t/(anim==='run'?72:109)):0;
    const w=height*im.naturalWidth/im.naturalHeight;
    g.translate(0,-Math.abs(step)*height*.034);
    g.rotate(step*.041);
    g.scale(1-breath*.35,1+breath);
    g.drawImage(im,-w/2,-height,w,height);
    g.restore();
    return true;
  }
  return{load:miniLoad,has,ok:id=>!!MINI[id]||ok(id),draw:miniDraw,frontUrl:id=>MINI_URL[id],pose};
})();
// ===== DATA =====


// ===== PERF: cached glow/star sprites, contexts without expensive shadowBlur =====
const PERF=(()=>{const GC={},SC={};
  function glow(c){if(GC[c])return GC[c];const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');const r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.3,c);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return GC[c]=k}
  function soft(c){const key='s'+c;if(GC[key])return GC[key];const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');const r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return GC[key]=k}
  function star(c){if(SC[c])return SC[c];const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');x.translate(32,32);const r=x.createRadialGradient(0,0,0,0,0,30);r.addColorStop(0,c);r.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=.55;x.fillStyle=r;x.fillRect(-32,-32,64,64);x.globalAlpha=1;x.fillStyle=c;x.beginPath();for(let i=0;i<8;i++){const rr=i%2?5:20,a=i*Math.PI/4;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.closePath();x.fill();x.fillStyle='#fff';x.beginPath();x.arc(0,0,4,0,7);x.fill();return SC[c]=k}
  function fast(g){try{Object.defineProperty(g,'shadowBlur',{set(){},get(){return 0},configurable:true})}catch(e){}return g}
  return{glow,soft,star,fast}})();
const STICON=(()=>{const C={stun:['#ffe066','#a06a00'],burn:['#ff8a3d','#8a1a00'],fragile:['#ff6aa8','#7a0a3a'],up:['#ffb347','#7a3a00'],down:['#9aa0ff','#20206a'],shield:['#8fd6ff','#0a3a6a']};
  const P={stun:new Path2D('M0 -6L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z'),burn:new Path2D('M0 -6C2 -3 4 -1 4 2A4 4 0 0 1 -4 2C-4 0 -2 -1 -2 -3C-1 -2 0 -1 0 0C0 -2 0 -4 0 -6Z'),fragile:new Path2D('M0 5L-5 0A3 3 0 0 1 0 -4A3 3 0 0 1 5 0Z M0 -4L-1 -1 1 0 -1 3'),up:new Path2D('M0 -6L5 0H2V5H-2V0H-5Z'),down:new Path2D('M0 6L5 0H2V-5H-2V0H-5Z'),shield:new Path2D('M0 -6L5 -4V0C5 3 3 5 0 6C-3 5 -5 3 -5 0V-4Z')};
  const IM={};
  const MAP={stun:'st_stun.png',burn:'crest/element-fire.webp',fragile:'st_fragile.png',up:'st_atkup.png',down:'st_weak.png',shield:'crest/shield.webp'};
  for(const [status,asset] of Object.entries(MAP)){const image=new Image();image.src='art/icons/'+asset;IM[status]=image}
  return(g,k,x,y,r,t)=>{const im=IM[k];if(im&&im.complete&&im.naturalWidth){const s=r*2.5*(1+.06*Math.sin(t/200));g.drawImage(im,x-s/2,y-s/2,s,s);return}const c=C[k];g.save();g.translate(x,y);const pl=1+.08*Math.sin(t/200);g.scale(pl,pl);g.fillStyle=c[1];g.beginPath();g.arc(0,0,r+1.5*(r/6.5),0,7);g.fill();const gr=g.createRadialGradient(0,-r*.4,0,0,0,r);gr.addColorStop(0,'#fff');gr.addColorStop(.5,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.scale(r/8,r/8);if(k==='stun')g.rotate(t/300);g.fillStyle='#fff';g.strokeStyle=c[1];g.lineWidth=1.2;g.fill(P[k]);g.stroke(P[k]);g.restore()}})();
const ELEM={
  fire:{n:'Пламя',c:'#ff6a3d',i:'🔥',beats:'storm'},
  storm:{n:'Буря',c:'#3ad1ff',i:'⚡',beats:'void'},
  void:{n:'Бездна',c:'#b45cff',i:'🌀',beats:'light'},
  light:{n:'Свет',c:'#ffd84a',i:'✦',beats:'fire'},
};
const elementIcon=(key,label='')=>`<img class="eli" src="art/icons/crest/element-${key}.webp" alt="${label}" draggable="false">`;
for(const k in ELEM)ELEM[k].i=elementIcon(k,ELEM[k].n);
const CLS={
  war:{n:'ББ',i:'⚔️',hp:1000,atk:110,def:40,spd:100,front:1,dt:'phys',rm:0.7},
  tank:{n:'ТАНК',i:'🛡️',hp:1550,atk:70,def:72,spd:85,front:2,dt:'phys',rm:1.0},
  mage:{n:'МАГ',i:'🔮',hp:760,atk:138,def:28,spd:96,front:0,dt:'mag',rm:1.5},
  arch:{n:'Стрелок',i:'🎯',hp:820,atk:128,def:32,spd:106,front:0,dt:'phys',rm:0.8},
  sup:{n:'САП',i:'✚',hp:920,atk:86,def:40,spd:112,front:0,dt:'mag',rm:1.3},
};
for(const k in CLS)CLS[k].i=`<img class="eli" src="art/icons/class_${k}.png" alt="${CLS[k].n}">`;

const RAR={
  R:{n:'Редкий',m:1,c:'#8fa3b8',g:'linear-gradient(135deg,#3b4658,#6d7d92)'},
  SR:{n:'Эпик',m:1.28,c:'#4aa8ff',g:'linear-gradient(135deg,#123a7a,#2f7de0)'},
  SSR:{n:'Легенда',m:1.62,c:'#c06bff',g:'linear-gradient(135deg,#4a1580,#a04af0)'},
  UR:{n:'Миф',m:2.05,c:'#ffc23a',g:'linear-gradient(135deg,#7a3a00,#ffb020 55%,#fff0a0)'},
  LIM:{n:'Лимитированная',m:2.14,c:'#ffbada',g:'linear-gradient(148deg,#46254f,#97345f 53%,#4d235d)'},
};
// ult types: aoe, single, multi, heal, shield, buff, revive, row
const HEROES=[
 {id:'aurielle',name:'Ауриэль и Веспера',rar:'LIM',el:'light',cls:'war',title:'Сёстры затмения',
  look:{skin:'#ffe5e8',hair:'#eeeaff',hs:0,out:'#e4d9c9',acc:'#8abaff',eye:'#8dcfff',extra:['wings']},weapon:'blade2',
  ult:{n:'Союз рассвета и тьмы',t:'row',m:2.15,st:'fragile',ch:.55,shieldRatio:.15},lore:'Веспера сражается мечом на земле. Ауриэль летит рядом, атакует магией света и защищает союзников.'},
 {id:'lunelle',name:'Люнель Лунная',rar:'LIM',el:'light',cls:'sup',title:'Садовница лунных вод',
  look:{skin:'#f9e2ed',hair:'#a587d6',hs:1,out:'#8d6ec0',acc:'#efd6ff',eye:'#c092f6',extra:['halo']},
  ult:{n:'Сад лотосов',t:'heal',m:1.25},lore:'Выращивает цветы на лунном свете и лечит ими ожоги Разлома.'},
 {id:'chrono',name:'Хрона Звёздная',rar:'LIM',el:'storm',cls:'mage',title:'Хранительница потерянных секунд',
  look:{skin:'#ffe1e0',hair:'#f98ccb',hs:2,out:'#3c258b',acc:'#e8bd77',eye:'#ffcbdf',extra:['halo']},
  ult:{n:'Три секунды до полуночи',t:'multi',m:1.05,hits:4,st:'stun',ch:.3},lore:'Часы Хроны отмеряют время до первой звезды. Кролик следит, чтобы она не сбилась.'},
 {id:'veira',name:'Вейра Терновая',rar:'LIM',el:'void',cls:'mage',title:'Хранительница алых крыльев',
  look:{skin:'#ffe5ea',hair:'#ece0f5',hs:1,out:'#751839',acc:'#e892bb',eye:'#b261bb',extra:['dwings']},
  ult:{n:'Терновое цветение',t:'aoe',m:2.45,st:'fragile',ch:.75},lore:'В руинах собора она выращивает розы из осколков Разлома. Каждый бутон хранит чужое обещание.'},
 {id:'astra',name:'Астелия Вейн',rar:'UR',el:'light',cls:'mage',title:'Звёздная архитекторка',
  look:{skin:'#ffe2cf',hair:'#f4f1ff',hs:1,out:'#2a2f8a',acc:'#ffd84a',eye:'#ffd84a',extra:['halo']},
  ult:{n:'Сверхновая',t:'aoe',m:2.4,st:'fragile',ch:.6},lore:'Собрала собственную звезду из списанных серверов.'},
 {id:'kairos',name:'Вальтер Кронос',rar:'UR',el:'void',cls:'war',title:'Пожиратель времени',
  look:{skin:'#e8d0c8',hair:'#1d1530',hs:0,out:'#1b1030',acc:'#b45cff',eye:'#ff3d8a',extra:['horns','scar','dwings']},weapon:'blade2',
  ult:{n:'Остановка Мгновения',t:'single',tru:1,m:4.4,st:'stun',ch:.8},lore:'Бывший босс Разлома. Уволился и перешёл на сторону героев.'},
 {id:'volta',name:'Райка Сэн',rar:'UR',el:'storm',cls:'mage',title:'Королева рельсотрона',
  look:{skin:'#ffe0d0',hair:'#3ad1ff',hs:2,out:'#14243a',acc:'#3ad1ff',eye:'#9ff3ff',extra:['phones']},
  ult:{n:'Рельсовый Шторм',t:'multi',m:1.15,hits:6,st:'stun',ch:.18},lore:'Стреляет быстрее, чем грузится реклама.'},
 {id:'phoenix',name:'Аурен Фенрис',rar:'UR',el:'fire',cls:'sup',title:'Перерождённый протокол',
  look:{skin:'#ffd8c0',hair:'#ff5a2a',hs:1,out:'#5a1408',acc:'#ffb020',eye:'#ffe27a',extra:['wings'],wing:'#ff9a3a'},
  ult:{n:'Протокол Возрождения',t:'revive',m:.45},lore:'Седьмая версия. Предыдущие шесть сгорели на работе.'},
 {id:'glitch',name:'Мирей Ноктис',rar:'UR',el:'void',cls:'mage',title:'Владычица ошибок',
  look:{skin:'#f0d8e8',hair:'#ff3d8a',hs:2,out:'#2a0a2a',acc:'#00ffc8',eye:'#00ffc8',extra:['crown']},
  ult:{n:'Синий Экран Смерти',t:'aoe',m:2.1,st:'burn',ch:1},lore:'Сломала игру. Потом решила её спасти.'},
 {id:'pyro',name:'Эшар Вермиль',rar:'SSR',el:'fire',cls:'mage',title:'Поджигатель неба',
  look:{skin:'#f4c8a8',hair:'#ff7a2a',hs:1,out:'#3a1a10',acc:'#ff6a3d',eye:'#ffcf3a',extra:['hat']},
  ult:{n:'Огненный Дождь',t:'aoe',m:1.9,st:'burn',ch:.9},lore:'Курит только метеориты.'},
 {id:'bastion',name:'Дариус Грант',rar:'SSR',el:'light',cls:'tank',title:'Живая стена',
  look:{skin:'#d8b098',hair:'#c0c8e0',hs:3,out:'#5a6a8a',acc:'#ffd84a',eye:'#7ad8ff',extra:['visor'],hood:'#8a9ab8'},
  ult:{n:'Эгида Неона',t:'shield',m:1.4},lore:'Никогда не отступал. Просто не умеет ходить назад.'},
 {id:'nyx',name:'Рейна Курогане',rar:'SSR',el:'void',cls:'war',title:'Тень без имени',
  look:{skin:'#e0c8d8',hair:'#3a2a5a',hs:3,out:'#150f22',acc:'#b45cff',eye:'#d08bff',extra:['visor'],hood:'#24183a'},weapon:'blade2',
  ult:{n:'Казнь Тенью',t:'single',tru:1,m:3.6,st:'fragile',ch:1},lore:'Её видели все. Никто не запомнил.'},
 {id:'lyra',name:'Лианна Сольвей',rar:'SSR',el:'light',cls:'sup',title:'Голос сервера',
  look:{skin:'#ffe6d8',hair:'#ffb8d8',hs:1,out:'#f4f0ff',acc:'#ff7ab8',eye:'#ff7ab8',extra:['ears','ribbon']},
  ult:{n:'Песнь Исцеления',t:'heal',m:2.6},lore:'Её стримы лечат лучше, чем аптечки.'},
 {id:'rain',name:'Кайден Вальтерис',rar:'SSR',el:'storm',cls:'mage',title:'Шторм в бутылке',
  look:{skin:'#ead6c8',hair:'#2a6aff',hs:0,out:'#0f2a5a',acc:'#9ff3ff',eye:'#9ff3ff',extra:['scarf']},
  ult:{n:'Цепная Молния',t:'multi',m:1.05,hits:5,st:'stun',ch:.25},lore:'Заряжает телефон пальцем.'},
 {id:'murr',name:'Нэко Рэй',rar:'SSR',el:'light',cls:'mage',title:'Мурлыкающий снайпер',
  look:{skin:'#fff0e0',hair:'#ffcf7a',hs:0,out:'#3a2a1a',acc:'#ffd84a',eye:'#7aff9a',extra:['ears','tail','scarf']},
  ult:{n:'Мяу-Залп',t:'multi',m:1.0,hits:6,st:'fragile',ch:.3},lore:'Подписал контракт за коробку и лазерную указку.'},
 {id:'silas',name:'Хаято Сигурэ',rar:'SSR',el:'storm',cls:'war',title:'Клинок бури',
  look:{skin:'#ffe0d0',hair:'#e8e8ff',hs:0,out:'#1a2238',acc:'#3ad1ff',eye:'#3ad1ff',extra:['scarf']},weapon:'sword',
  ult:{n:'Разрез Грозы',t:'row',m:2.8,st:'stun',ch:.4},lore:'Пришёл с сервера, где всегда идёт гроза. Его клинок быстрее молнии.'},
 {id:'grom',name:'Бьёрн Айрон',rar:'SR',el:'storm',cls:'tank',title:'Трансформатор',
  look:{skin:'#c89878',hair:'#ffe14a',hs:0,out:'#2a3a5a',acc:'#3ad1ff',eye:'#3ad1ff',extra:[]},
  ult:{n:'Заземление',t:'shield',m:1.1},lore:'Его трудно вывести из себя. Только током.'},
 {id:'cipher',name:'Сайфер Рэйвен',rar:'SR',el:'void',cls:'mage',title:'Хакер-снайпер',
  look:{skin:'#f0d0b8',hair:'#20d0a0',hs:3,out:'#101820',acc:'#20ffa0',eye:'#20ffa0',extra:['visor'],hood:'#1a2a30'},
  ult:{n:'Взлом Цели',t:'single',m:3.4,st:'fragile',ch:.8},lore:'Знает пароль от вашего Wi-Fi.'},
 {id:'mila',name:'Мию Хосино',rar:'SR',el:'light',cls:'sup',title:'Диджей поддержки',
  look:{skin:'#ffe0cc',hair:'#a07aff',hs:2,out:'#2a1a4a',acc:'#ffd84a',eye:'#ffd84a',extra:['phones']},
  ult:{n:'Бас-Буст',t:'buff',m:.3},lore:'Под её биты атака растёт сама.'},
 {id:'zhar',name:'Рэн Араши',rar:'SR',el:'fire',cls:'war',title:'Уличный боец',
  look:{skin:'#d8a080',hair:'#2a1a1a',hs:0,out:'#8a1a1a',acc:'#ff9a2a',eye:'#ff9a2a',extra:['scar','scarf']},
  ult:{n:'Кулак Вулкана',t:'single',m:3.3,st:'burn',ch:1},lore:'Однажды подрался с Разломом. Ничья.'},
 {id:'tesla',name:'Эйра Штайн',rar:'SR',el:'storm',cls:'sup',title:'Инженер-медик',
  look:{skin:'#f4dcc8',hair:'#ff9a3a',hs:2,out:'#3a4a5a',acc:'#3ad1ff',eye:'#3ad1ff',extra:['phones']},
  ult:{n:'Нано-Ремонт',t:'heal',m:1.9},lore:'Чинит героев изолентой и любовью.'},
 {id:'raven',name:'Мальрик Вейл',rar:'SR',el:'void',cls:'mage',title:'Некромант облака',
  look:{skin:'#d8d0e0',hair:'#101018',hs:1,out:'#1a1028',acc:'#7a5aff',eye:'#ff4a6a',extra:['hat']},
  ult:{n:'Стая Тьмы',t:'row',m:2.6,st:'burn',ch:.7},lore:'Хранит души в облачном хранилище.'},
 {id:'scrap',name:'Бруно Ферран',rar:'R',el:'fire',cls:'tank',title:'Мусорный рыцарь',
  look:{skin:'#c8a088',hair:'#6a4a2a',hs:3,out:'#5a4a3a',acc:'#ff8a3a',eye:'#ffcf3a',extra:['visor'],hood:'#7a6a5a'},
  ult:{n:'Броня из Хлама',t:'shield',m:.9},lore:'Собран со свалки. Почти полностью.'},
 {id:'pixel',name:'Юки Рэй',rar:'R',el:'storm',cls:'mage',title:'Новичок с бластером',
  look:{skin:'#ffe0c8',hair:'#3a8aff',hs:0,out:'#2a3a4a',acc:'#9ff3ff',eye:'#3a8aff',extra:[]},
  ult:{n:'Очередь',t:'multi',m:.9,hits:4},lore:'Мечтает стать UR. Работает над этим.'},
 {id:'sol',name:'Люциан Аурель',rar:'R',el:'light',cls:'mage',title:'Ученик солнца',
  look:{skin:'#f8d8c0',hair:'#ffd84a',hs:0,out:'#6a4a1a',acc:'#fff0a0',eye:'#ffb020',extra:['ribbon']},
  ult:{n:'Солнечный Луч',t:'row',m:1.9},lore:'Светится от радости. Буквально.'},
];
const HMAP=Object.fromEntries(HEROES.map(h=>[h.id,h]));

// Sprites (companions)
const SPRITES=[
 {id:'whale',name:'Неоновый Кит',rar:'UR',shape:'whale',c1:'#2a6aff',c2:'#9ff3ff',role:'Лечение',sk:{t:'heal',m:.9},desc:'Восстанавливает HP всем союзникам.',bonus:'Ядро ≥ врага: лечение +30%'},
 {id:'catdrone',name:'Кото-Дрон',rar:'SSR',shape:'cat',c1:'#f4f0ff',c2:'#ff4a8a',eye:'#3ad1ff',role:'Оглушение',sk:{t:'multi',m:.55,hits:5,st:'stun',ch:.2},desc:'5 лазерных ударов по случайным врагам, шанс оглушить.',bonus:'Ядро ≥ врага: +1 удар'},
 {id:'shadowfox',name:'Тень-Лис',rar:'SSR',shape:'fox',c1:'#3a2a5a',c2:'#ff4a8a',role:'Проклятие',sk:{t:'aoe',m:.7,st:'burn',ch:.9},desc:'Проклятие на всех врагов: урон каждый ход.',bonus:'Ядро ≥ врага: проклятие сильнее'},
 {id:'mercury',name:'Ртутный Дракон',rar:'UR',shape:'dragon',c1:'#c0c8e0',c2:'#ff3d6a',role:'Хрупкость',sk:{t:'aoe',m:1.1,st:'fragile',ch:.7},desc:'Ртутное дыхание по всем врагам, делает их хрупкими.',bonus:'Ядро ≥ врага: +30% урона'},
 {id:'moth',name:'Сакура-Мотылёк',rar:'SR',shape:'moth',c1:'#ffb8d8',c2:'#ff5a9a',role:'Усиление',sk:{t:'buff',m:.2},desc:'Пыльца усиливает атаку всех союзников.',bonus:'Ядро ≥ врага: +энергия 20'},
 {id:'jelly',name:'Звёздная Медуза',rar:'SSR',shape:'jelly',c1:'#b45cff',c2:'#ffd84a',role:'Очищение',sk:{t:'heal',m:.6,cleanse:1},desc:'Снимает дебаффы и лечит союзников.',bonus:'Ядро ≥ врага: лечение +30%'},
 {id:'scorp',name:'Вирус-Скорпион',rar:'SR',shape:'scorp',c1:'#3a1a3a',c2:'#ff2a4a',role:'Снятие щитов',sk:{t:'strip',m:.9},desc:'Снимает щиты и баффы у врагов, наносит урон.',bonus:'Ядро ≥ врага: ослабление'},
 {id:'slimeking',name:'Глитч-Слайм',rar:'SR',shape:'slime',c1:'#20e0a0',c2:'#ff4a8a',role:'Щит',sk:{t:'shield',m:.5},desc:'Желейный щит для всей команды.',bonus:'Ядро ≥ врага: щит +30%'},
 {id:'golem',name:'Пиксель-Голем',rar:'SSR',shape:'golem',c1:'#6a7a5a',c2:'#ffd84a',role:'Урон по ряду',sk:{t:'row',m:1.3,st:'stun',ch:.3},desc:'Бьёт задний ряд врагов, может оглушить.',bonus:'Ядро ≥ врага: +шанс оглушения'},
 {id:'chick',name:'Солнечный Птенец',rar:'UR',shape:'bird',c1:'#ffb020',c2:'#ff5a2a',role:'Огонь',sk:{t:'aoe',m:1.0,st:'burn',ch:1},desc:'Огненный ураган по всем врагам.',bonus:'Ядро ≥ врага: +горение'},
];
const SMAP=Object.fromEntries(SPRITES.map(s=>[s.id,s]));
const ALBUMS=[
 {n:'Глубины и Звёзды',ids:['whale','jelly'],b:{atk:.03,hp:.05}},
 {n:'Кошачьи Хроники',ids:['catdrone','shadowfox'],b:{atk:.04,hp:.03}},
 {n:'Песнь Огня и Ртути',ids:['mercury','chick'],b:{atk:.05,hp:.04}},
 {n:'Сад Вирусов',ids:['moth','scorp'],b:{atk:.02,hp:.03}},
 {n:'Пиксельная Лаборатория',ids:['slimeking','golem'],b:{atk:.02,hp:.04}},
];

const RIFT_BUFFS=[
 {id:'atk',n:'Перегрузка',d:'+20% атаки команде'},
 {id:'hp',n:'Броня Нано',d:'+25% макс. HP команде'},
 {id:'heal',n:'Ремкомплект',d:'Сразу лечит 40% HP'},
 {id:'crit',n:'Глаз Хакера',d:'+20% шанс крита'},
 {id:'energy',n:'Разгон',d:'Начало боя с 50 энергии'},
 {id:'leech',n:'Вампир-код',d:'Вампиризм 15%'},
 {id:'sprite2',n:'Дубль Спрайта',d:'Спрайт действует дважды'},
 {id:'revive',n:'Бэкап',d:'Воскрешает павших с 50% HP'},
 {id:'spd',n:'Овердрайв',d:'+15 скорости команде'},
 {id:'thorns',n:'Шипы',d:'Отражает 20% урона'},
];
const riftBuffIcon=id=>`<img class="rift-buff-icon" src="art/icons/crest/buff-${id}.webp" alt="" draggable="false">`;

const GEAR_SLOTS=[{k:'w',n:'Оружие',i:'🗡️',st:'atk'},{k:'a',n:'Броня',i:'🥋',st:'hp'},{k:'h',n:'Шлем',i:'⛑️',st:'def'},{k:'b',n:'Ботинки',i:'👢',st:'spd'}];
const GEAR_TIERS=[{n:'Серое',c:'#8fa3b8'},{n:'Зелёное',c:'#5ad85a'},{n:'Синее',c:'#4aa8ff'},{n:'Фиолетовое',c:'#c06bff'},{n:'Оранжевое',c:'#ffa23a'},{n:'Красное',c:'#ff3d5a'}];


const SHOP={
 packs:[
  {id:'d1',tab:'day',n:'Ежедневный бесплатный',p:0,lim:1,it:{gems:50,tickets:2}},
  {id:'d2',tab:'day',n:'Набор новичка',p:99,lim:1,it:{gems:600,tickets:10,gold:200000}},
  {id:'d3',tab:'day',n:'Набор опыта',p:299,lim:1,it:{exp:300000,gold:300000}},
  {id:'w1',tab:'week',n:'Недельный бесплатный',p:0,lim:1,it:{gems:200,cores:3}},
  {id:'w2',tab:'week',n:'Набор призыва',p:399,lim:2,it:{tickets:30,gems:300}},
  {id:'w3',tab:'week',n:'Набор спрайтов',p:799,lim:2,it:{cores:30,gems:500}},
  {id:'m1',tab:'month',n:'Месячный бесплатный',p:0,lim:1,it:{gems:500,tickets:10}},
  {id:'m2',tab:'month',n:'UR-сундук избранного',p:2390,lim:1,it:{urShard:60,tickets:50}},
  {id:'m3',tab:'month',n:'Легенда Разлома',p:7990,lim:1,it:{gems:12000,tickets:150,cores:80}},
 ],
 gems:[{g:60,p:79},{g:300,p:379},{g:680,p:799},{g:1280,p:1490},{g:3280,p:3790},{g:6480,p:7490}],
};
const PASS_LEVELS=30;

// Custom painted art (file in art/ folder) and its size multiplier in battle
const ART_FILES={sprite:{slimeking:1.25,whale:1.25,catdrone:1.25,shadowfox:1.25,mercury:1.25,moth:1.25,jelly:1.25,scorp:1.25,golem:1.25,chick:1.25},enemy:{slime:1.1,bot:1.1,bat:1.1,golem:1.15,ghost:1.1}};

// Painted backgrounds (art/bg_<name>.webp). Add a name here once the file exists.
const BG_FILES=['forest','town','tower','cave','arena','camp','city','ch_market','ch_metro','ch_docks','ch_roof','ch_lab','ch_core','rift_battle','guild_boss','worldboss'];
// ===== ENGINE: state, stats, economy =====
const SAVE_KEY='neonrift_save_v1';
const SAVE_VERSION=2;
const CAL_BONUS={3:{awk:20},7:{gems:500},10:{awk:30},14:{urShard:20},21:{cores:20},40:{awk:60},30:{tickets:30,gems:1000},50:{urShard:50},60:{gems:2000},77:{tickets:77},90:{urShard:60},100:{urShard:100,gems:5000}};
const CALENDAR_DAYS=100;
const calendarBaseTickets=days=>39*days+Math.max(0,days-11);
const calendarTickets=days=>calendarBaseTickets(days)+Object.entries(CAL_BONUS)
  .reduce((total,[day,reward])=>total+(+day<=days?(reward.tickets||0):0),0);
const CALENDAR_TOTAL=calendarTickets(CALENDAR_DAYS);
const calendarDayTickets=day=>calendarBaseTickets(day)-calendarBaseTickets(day-1);
const rnd=(a,b)=>a+Math.random()*(b-a), ri=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function fmt(n){n=Math.floor(n);if(n>=1e9)return(n/1e9).toFixed(2)+'B';if(n>=1e6)return(n/1e6).toFixed(n>=1e7?1:2)+'M';if(n>=1e4)return(n/1e3).toFixed(1)+'K';return String(n)}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const weekKey=()=>{const d=new Date();const o=new Date(d.getFullYear(),0,1);return d.getFullYear()+'w'+Math.floor(((d-o)/864e5+o.getDay())/7)};
const monthKey=()=>{const d=new Date();return d.getFullYear()+'m'+d.getMonth()};

function newState(){
  return {v:SAVE_VERSION,name:'Курьер',plvl:1,pxp:0,gold:50000,gems:3000,exp:30000,tickets:50,cores:10,guildCoins:0,urShard:0,
    heroes:{pixel:{lvl:5,star:HeroRank.starter,shards:0,gear:{}},sol:{lvl:5,star:HeroRank.starter,shards:0,gear:{}},scrap:{lvl:5,star:HeroRank.starter,shards:0,gear:{}},mila:{lvl:5,star:HeroRank.starter,shards:0,gear:{}}},
    team:['scrap','pixel','sol','mila',null],sprites:{slimeking:{star:1,shards:0}},activeSprite:'slimeking',core:1,
    stage:1,afkT:Date.now(),pity:0,premLegendPity:0,eventPity:0,eventLegendPity:0,wish:'astra',totalPulls:0,firstTen:false,spritePity:0,
    daily:null,login:{day:0,last:''},pass:{xp:0,prem:false,cf:[],cp:[]},vipSpent:0,fund:{bought:false,cl:[]},shop:{},
    arena:{pts:1000,wins:0},guild:{tree:{war:0,tank:0,mage:0,arch:0,sup:0},best:0,total:0},
    rift:null,riftBest:0,bag:{},stats:{wins:0,ults:0},tut:0,fxVolume:65,muted:false,speed:1};
}
const SAVE_SLOT=()=>NeonAccounts.gameKey();
let S,lastSaved=null,saveBlocked=false,saveNotice='';
function readSave(raw){
  const data=raw?JSON.parse(raw):null;
  if(!data||![1,SAVE_VERSION].includes(data.v)||!data.heroes||typeof data.heroes!=='object'||Array.isArray(data.heroes)||!Array.isArray(data.team)
    ||!Number.isInteger(data.stage)||data.stage<1
    ||Object.entries(data.heroes).some(([id,h])=>!Object.hasOwn(HMAP,id)||!h||!Number.isInteger(h.lvl)||h.lvl<1
      ||!Number.isInteger(h.star)||h.star<(data.v===1?1:HeroRank.starter)||h.star>(data.v===1?6:HeroRank.max))
    ||data.team.some(id=>id&&(!Object.hasOwn(HMAP,id)||!Object.hasOwn(data.heroes,id))))throw new Error('Invalid save');
  const state={...newState(),...data};
  if(state.v===1){
    for(const hero of Object.values(state.heroes))hero.star+=HeroRank.starter-1;
    const completed=Number.isInteger(state.cal?.n)?clamp(state.cal.n,0,CALENDAR_DAYS):0;
    state.tickets+=calendarBaseTickets(completed)-10*completed;
    state.v=SAVE_VERSION;
  }
  return state;
}
function load(){
  S=newState();
  try{
    const local=localStorage.getItem(SAVE_SLOT());
    const raw=NeonAccounts.restoreSave||local;
    if(raw){
      try{S=readSave(raw);lastSaved=local}
      catch{
        try{
          const backup=localStorage.getItem(SAVE_SLOT()+'_backup');
          S=readSave(backup);
          saveNotice='Загружена резервная копия прогресса';
          save();
        }catch{
          saveBlocked=true;
          saveNotice='Сохранение повреждено. Игра открыта во временном режиме';
        }
      }
    }
  }catch{saveBlocked=true;saveNotice='Хранилище браузера недоступно. Игра открыта во временном режиме'}
  applyIdentity();
  document.documentElement.classList.toggle('rift-reduced-motion',Boolean(S.reduceMotion));
  ensureDaily();
  save();
}
function save(){
  if(saveBlocked)return;
  try{
    const raw=JSON.stringify(S);
    if(raw===lastSaved)return;
    if(lastSaved){
      try{localStorage.setItem(SAVE_SLOT()+'_backup',lastSaved)}catch{}
    }
    localStorage.setItem(SAVE_SLOT(),raw);
    lastSaved=raw;NeonAccounts.syncLater(raw);
  }catch{
    saveBlocked=true;
    saveNotice='Хранилище переполнено или недоступно. Прогресс сохраняется только до закрытия игры';
    if($('#toast')&&curTab)toast(saveNotice);
  }
}
function ensureDaily(){
  const t=today();
  if(!S.daily||S.daily.date!==t){S.hearts=(S.hearts||0)+60;S.daily={date:t,q:{win:0,summon:0,afk:0,lvl:0,arena:0,sprite:0,rift:0,guild:0},cl:[],pts:0,chests:[],freeHero:true,freeSprite:true,raids:1,arena:5,guildTries:2,assist:false}}
  if(S.login.last!==t){S.login.last=t;S.login.day=(S.login.day%7)+1;S.login.pending=true}
}

// ---------- stats ----------
const GEAR_NAMES={"w":["Стальной клинок","Клык лесного стража","Лазурный разряд","Песнь сумерек","Солнечный каратель","Сердце вечного разлома"],"a":["Стальной нагрудник","Панцирь лесного стража","Мантия лазурной бездны","Облачение лунной тени","Доспех золотого рассвета","Эгида вечности"],"h":["Шлем дозорного","Маска лесного стража","Диадема лазурного пламени","Венец ночного дозора","Корона солнечного ордена","Венец разрушенных звёзд"],"b":["Сапоги странника","Шаг лесного стража","Поступь лазурного ветра","Сапоги безмолвной ночи","Крылья золотого рассвета","Поступь вечности"]};
const gearName=(slot,tier)=>GEAR_NAMES[slot]?.[tier]||GEAR_SLOTS.find(s=>s.k===slot)?.n||'Снаряжение';
const GEAR_VAL={atk:[8,20,40,75,130,220],hp:[80,200,400,750,1300,2200],def:[4,10,20,36,60,100],spd:[2,4,7,10,14,20]};
function spriteBond(album){
  const stars=album.ids.map(id=>S.sprites[id]?.star||0);
  const rank=Math.min(...stars);
  const bonus=rank?{atk:album.b.atk+(rank-1)*.01,hp:album.b.hp+(rank-1)*.01}:{atk:0,hp:0};
  return{stars,rank,bonus};
}
function albumBonus(){
  return ALBUMS.reduce((total,album)=>{
    const {bonus}=spriteBond(album);
    return {atk:total.atk+bonus.atk,hp:total.hp+bonus.hp};
  },{atk:0,hp:0});
}
function heroStats(id,ov,rank){
  const d=HMAP[id],h=ov||S.heroes[id],c=CLS[d.cls],r=RAR[d.rar].m;
  const stars=HeroRank.steps(rank??h.star),lm=1+(h.lvl-1)*.09,sm=1+stars*.22;
  let hp=c.hp*r*lm*sm, atk=c.atk*r*lm*sm, def=c.def*r*(1+(h.lvl-1)*.05)*sm, spd=c.spd+stars*2;
  const g=h.gear||{};
  GEAR_SLOTS.forEach(s=>{const t=g[s.k];if(t==null)return;const v=GEAR_VAL[s.st][t];if(s.st==='atk')atk+=v*(1+h.lvl*.03);if(s.st==='hp')hp+=v*(1+h.lvl*.03);if(s.st==='def')def+=v*(1+h.lvl*.02);if(s.st==='spd')spd+=v});
  let xcr=0;if(!ov){const gt=S.guild.tree[d.cls]||0;atk*=1+gt*.02;hp*=1+gt*.02;const ab=albumBonus();atk*=1+ab.atk;hp*=1+ab.hp;
    (h.imp||[]).forEach(t=>{if(t!=null){atk*=1+IMP_V[t];hp*=1+IMP_V[t]}});(h.chip||[]).forEach(t=>{if(t!=null){def*=1+CHIP_DEF[t];xcr+=CHIP_CR[t]}});const awm=1+(h.aw||0)*AW_STAT;atk*=awm;hp*=awm;const rb=rshBonus();atk*=1+rb.atk;hp*=1+rb.hp;def*=1+rb.def;spd+=rb.spd;xcr+=rb.crit}
  const pen=Math.min(.4,(d.cls==='arch'?.08:d.cls==='war'?.05:0)+stars*.02+Object.values(g).filter(x=>x!=null).reduce((a,t)=>a+t*.006,0));
  return{hp:Math.round(hp),atk:Math.round(atk),def:Math.round(def),res:Math.round(def*c.rm),spd:Math.round(spd),crit:+((d.cls==='arch'?.2:.1)+xcr).toFixed(3),pen:+pen.toFixed(3)};
}
const powerOf=s=>Math.round((s.hp*.25+s.atk*3+s.def*2+s.spd*4)*10);
function teamPower(){return S.team.filter(Boolean).reduce((a,id)=>a+powerOf(heroStats(id)),0)}
const lvlCost=HeroEconomy.levelCost;
const SPRITE_STAR_COST=[0,10,20,40,60,90];
const MAX_SPRITE_STAR=6, MAX_HERO_LEVEL=HeroRank.levelCap(HeroRank.max);
const heroUpgrade=id=>HeroRank.upgrade(S.heroes[id],HMAP[id].rar==='UR'?S.urShard:0);

// ---------- rewards ----------
function grant(it,mult=1){const lines=[];for(const k in it){
  if(k==='gear'){
    if(it.gear.length){it.gear.forEach(gk=>{S.bag[gk]=(S.bag[gk]||0)+1});lines.push({k:'gear',v:it.gear.length})}
    continue;
  }
  const v=Math.round(it[k]*mult);if(!v)continue;
  if(INVK.test(k)){inv()[k]=(inv()[k]||0)+v;lines.push({k,v});continue}
  S[k]=(S[k]||0)+v;lines.push({k,v})}save();return lines}
const RES={riftKeys:{n:'Ключи тайника',i:ICON.svg('riftKey','ri')},gold:{n:'Золото',i:'🪙'},gems:{n:'Алмазы',i:'💎'},exp:{n:'Опыт',i:'📘'},tickets:{n:'Билеты призыва',i:'🎫'},cores:{n:'Ядра спрайтов',i:'🔷'},guildCoins:{n:'Жетоны гильдии',i:'🏅'},urShard:{n:'UR-осколки',i:'🌟'},gear:{n:'Снаряжение',i:'🎒'},pxp:{n:'Опыт аккаунта',i:'⭐'},hearts:{n:'Сердечки дружбы',i:'❤'},awk:{n:'Ядра пробуждения',i:'✦'}};
{const M={awk:'awaken',hearts:'heart',gold:'coin',gems:'gem',exp:'book',tickets:'ticket',cores:'crystal',guildCoins:'medal',urShard:'shard',gear:'bag',pxp:'star'};for(const k in M)RES[k].i=ICON.svg(M[k],'ri')}
// ---------- items: implants / chips / rift shards ----------
const ITIER=['Серый','Зелёный','Синий','Фиолетовый','Золотой','Красный'];
const ITC=['#8fa3b8','#5ad85a','#4aa8ff','#c06bff','#ffa23a','#ff3d5a'];
const itemIco=(row,t)=>`<span class="ri" style="display:inline-block;background:url(art/icons/items3.webp) ${t*20}% ${row*50}%/600% 300% no-repeat"></span>`;
const itemBig=(row,t,sz,dim)=>`<span style="display:inline-block;width:${sz}px;height:${sz}px;background:url(art/icons/items3.webp) -${t*sz}px -${row*sz}px/${sz*6}px ${sz*3}px no-repeat;${dim?'opacity:.22;filter:grayscale(1)':''}"></span>`;
const IMP_V=[.03,.05,.08,.12,.17,.24],CHIP_DEF=[.04,.07,.11,.16,.22,.30],CHIP_CR=[.005,.01,.015,.02,.03,.04];
const RSH=[{n:'Осколок Стойкости',s:'hp',b:.01,d:'ХП'},{n:'Осколок Ярости',s:'atk',b:.012,d:'АТК'},{n:'Осколок Брони',s:'def',b:.015,d:'ЗАЩ'},{n:'Осколок Ветра',s:'spd',b:1.5,d:'СКР'},{n:'Осколок Фокуса',s:'crit',b:.008,d:'Крит'},{n:'Осколок Разлома',s:'all',b:.012,d:'АТК и ХП'}];
const RSH_COST=[10,20,40,60,80,100];
const IMP_CRAFT={n:3,g:t=>20000*(t+1)*(t+1)},CHIP_CRAFT={n:5,g:t=>15000*(t+1)*(t+1)};
for(let t=0;t<6;t++){RES['imp'+t]={n:ITIER[t]+' имплант',i:itemIco(0,t)};RES['chip'+t]={n:ITIER[t]+' чип',i:itemIco(1,t)};RES['rs'+t]={n:'Фрагм. «'+RSH[t].n+'»',i:itemIco(2,t)}}
const INVK=/^(imp|chip|rs)\d$/;
function inv(){S.inv=S.inv||{};return S.inv}
function rshStars(){S.rsh=S.rsh||[0,0,0,0,0,0];return S.rsh}
function rshBonus(){const r={hp:0,atk:0,def:0,spd:0,crit:0};rshStars().forEach((s,t)=>{if(!s)return;const x=RSH[t],v=x.b*s;if(x.s==='all'){r.atk+=v;r.hp+=v}else r[x.s]+=v});RCOL.forEach(c=>{const l=rcolLvl(c);if(l)c.f(r,l)});return r}
const pct=v=>'+'+(Math.round(v*1000)/10)+'%';
function forgeReady(){const I=inv();return rshStars().some((s,t)=>s<6&&(I['rs'+t]||0)>=RSH_COST[s])}

// ---------- awakening constellation ----------
const AW_MAX=30,AW_KEY=[1,5,15,25,30],AW_STAT=.015;
const awCost=n=>({awk:Math.round(5+(n-1)*1.55),gold:15000*n});
const awKeys=a=>AW_KEY.filter(k=>a>=k).length;
const AW_KEYTXT={1:'Ульта +10% силы',5:'Ульта +10% и +5% шанс эффекта',15:'Ульта +10%, новое имя ульты ✦',25:'Ульта +10% и +5% шанс эффекта',30:'Ульта +10% · Полное пробуждение'};
function awUlt(id,ult){const a=(S.heroes[id]||{}).aw||0,k=awKeys(a);if(!k)return ult;const u=Object.assign({},ult);u.m=ult.t==='revive'?Math.min(1,ult.m*(1+.1*k)):ult.m*(1+.1*k);if(u.ch!=null)u.ch=Math.min(1,u.ch+.05*(k>=4?2:k>=2?1:0));if(a>=15)u.n=ult.n+' ✦';return u}
function awPts(){const P=[];for(let i=0;i<AW_MAX;i++){const t=i/(AW_MAX-1),ang=-Math.PI/2+t*Math.PI*3.4,r=18+t*82;P.push([130+Math.cos(ang)*r*1.15,108+Math.sin(ang)*r*.95])}return P}
function awHtml(id){const h=S.heroes[id],a=h.aw||0,d=HMAP[id],ec=ELEM[d.el].c,P=awPts(),nx=a+1,c=a<AW_MAX?awCost(nx):null;
  let lines='',dots='';for(let i=0;i<AW_MAX;i++){const[x,y]=P[i],on=i<a,key=AW_KEY.includes(i+1),cur=i===a;
    if(i)lines+=`<line x1="${P[i-1][0].toFixed(1)}" y1="${P[i-1][1].toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${on?ec:'rgba(200,180,255,.22)'}" stroke-width="${on?2:1.2}"/>`;
    dots+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${key?7:4}" fill="${on?(key?'#ffd56a':ec):'#2a1a4a'}" stroke="${key?'#ffd56a':on?'#fff':'rgba(200,180,255,.5)'}" stroke-width="${cur?2.5:1.2}" ${on?`filter="url(#awg)"`:''}>${cur?'<animate attributeName="r" values="'+(key?7:4)+';'+(key?10:7)+';'+(key?7:4)+'" dur="1.2s" repeatCount="indefinite"/>':''}</circle>`}
  const nk=AW_KEY.find(k=>k>a);const pct=Math.round(a*AW_STAT*1000)/10;
  return`<div class="h2">Пробуждение ${a}/${AW_MAX}</div><div class="card" style="background:radial-gradient(circle at 50% 45%,#2a1658,#0e0820 75%)!important;border:2px solid ${ec}!important;padding:6px 8px 10px">
  <svg viewBox="0 0 260 216" style="width:100%;display:block"><defs><filter id="awg"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${lines}${dots}</svg>
  <div style="color:#fff;font:700 12px/1.45 Manrope,system-ui;text-align:center">Бонус: <b style="color:${ec}">+${pct}% АТК и ХП</b> · ульта <b style="color:#ffd56a">+${awKeys(a)*10}%</b>${a>=15?' · <b style="color:#ffd56a">'+awUlt(id,d.ult).n+'</b>':''}<br>${nk?`<span style="color:#d8c8ff">Узел ${nk}: ${AW_KEYTXT[nk]}</span>`:'<span style="color:#ffd56a">Полностью пробуждён!</span>'}</div></div>
  ${c?`<div class="row" style="margin-top:8px;justify-content:center;gap:10px;font:700 13px Manrope,system-ui;color:#fff">${ICON.svg('awaken','ri')} ${fmt(S.awk||0)}/${c.awk} &nbsp; ${ICON.svg('coin','ri')} ${fmt(S.gold)}/${fmt(c.gold)}</div><button class="btn ${(S.awk||0)>=c.awk&&S.gold>=c.gold?'gold':'gray'} awb" style="width:100%;margin-top:6px">Зажечь узел ${nx}</button>`:''}
  <div class="mut" style="margin-top:6px">Ядра пробуждения: Разлом, курьерские заказы, календарь 4096.</div>`}
function awUp(id){const h=S.heroes[id],a=h.aw||0;if(a>=AW_MAX)return false;const c=awCost(a+1);if((S.awk||0)<c.awk){toast('Не хватает ядер пробуждения');return false}if(S.gold<c.gold){toast('Не хватает золота');return false}
  S.awk-=c.awk;S.gold-=c.gold;h.aw=a+1;SFX.ur&&SFX.ur();toast(AW_KEY.includes(h.aw)?`Ключевой узел ${h.aw}! ${AW_KEYTXT[h.aw]}`:`Узел ${h.aw} зажжён`);save();return true}
// shard collections
const RCOL=[{a:0,b:1,n:'Стойкость и Ярость',d:l=>`+${2*l}% ХП и АТК`,f:(r,l)=>{r.hp+=.02*l;r.atk+=.02*l}},
  {a:2,b:3,n:'Броня Ветра',d:l=>`+${3*l}% ЗАЩ · +${l} СКР`,f:(r,l)=>{r.def+=.03*l;r.spd+=l}},
  {a:4,b:5,n:'Фокус Разлома',d:l=>`+${l}% крит · +${2*l}% АТК`,f:(r,l)=>{r.crit+=.01*l;r.atk+=.02*l}}];
const rcolLvl=c=>Math.min(rshStars()[c.a],rshStars()[c.b]);

// ---------- courier orders ----------
const COUR_W=[30,30,22,12,5,1],COUR_DUR=[30,60,120,240,360,480],COUR_NEED=[1,1,2,2,3,3];
const COUR_NAMES=['Посылка на Неоновый рынок','Груз для Доков','Срочно в Метро','Ящик на крышу небоскрёба','Образцы в Лабораторию','Пакет к Ядру Разлома','Цветы для Сакуры-сквера','Запчасти в мастерскую','Секретный кейс','Ночная доставка'];
function newOrder(){let r=Math.random()*100,t=0;for(;t<5;t++){if(r<COUR_W[t])break;r-=COUR_W[t]}
  const st=S.stage||1,rw={gold:Math.round((1500+st*300)*(1+t))};const gm=[0,10,25,50,100,200][t];if(gm)rw.gems=gm;
  const roll=Math.random();if(roll<.35)rw['imp'+Math.max(0,t-1)]=1;else if(roll<.7)rw['chip'+Math.max(0,t-1)]=2;else rw['rs'+Math.floor(Math.random()*(t+1))]=4+t*3;
  if(t>=2)rw.awk=4*t;if(t>=3&&Math.random()<.5)rw['rs'+Math.floor(Math.random()*6)]=3+t;
  return{t,n:pick(COUR_NAMES),dur:COUR_DUR[t],need:COUR_NEED[t],rw,st:null,h:[]}}
function courier(){if(!S.cour||!S.cour.list)S.cour={list:[0,1,2,3].map(newOrder)};return S.cour}
const ordDone=o=>o.st&&Date.now()>=o.st+o.dur*60000;
function courierReady(){return courier().list.some(ordDone)}
const fmtT=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0')};

function openCourier(){const C=courier();
  const o=el(`<div class="gacha fx2 reward-screen" style="background:linear-gradient(rgba(10,4,30,.05),rgba(10,4,30,.2) 35%,rgba(10,4,30,.5)),url(art/bg_courier.webp) center top/cover !important"></div>`);$('#app').appendChild(o);
  let tm=null;const close=()=>{clearInterval(tm);o.remove();refresh()};
  const busy=()=>C.list.filter(x=>x.st).flatMap(x=>x.h);
  const ready=()=>C.list.flatMap((order,i)=>ordDone(order)?[i]:[]);
  function claim(indices){
    const rewards=[];
    for(const i of indices){
      const order=C.list[i];
      if(!ordDone(order))continue;
      rewards.push(order.rw);
      C.list[i]=newOrder();
    }
    if(!rewards.length)return;
    const lines=grantBatch(rewards);
    renderTop();render();showRewards(lines,rewards.length===1?'Заказ доставлен!':'Заказы доставлены!');
  }
  const render=()=>{const scroll=$('.reward-body',o)?.scrollTop||0;o.innerHTML=`<header class="reward-top row"><button class="btn sm gray back">← Назад</button><span class="sp"></span><button class="btn sm cyan rf">Обновить · 20 ${ICON.svg('gem','ri')}</button></header><div class="reward-body">
    <div class="ftitle">Курьерская станция</div><div class="mut" style="text-align:center;margin:-4px 12px 10px;text-shadow:0 1px 2px #000;color:#fff">Отправляй героев с заказами — они вернутся с наградой. Герои в пути всё равно сражаются.</div>
    <div>${C.list.map((x,i)=>{const done=ordDone(x),go=x.st&&!done;
      return`<div class="srw ${done?'ready':''}" style="--tc:${ITC[x.t]}"><div class="srh" style="display:flex;align-items:center;gap:6px"><span style="width:10px;height:10px;border-radius:50%;background:${ITC[x.t]};box-shadow:0 0 6px ${ITC[x.t]}"></span><span class="sp">${x.n}</span><small style="color:${ITC[x.t]};font-weight:800">${ITIER[x.t]}</small></div>
      <div class="srb" style="flex-wrap:wrap;gap:6px"><div class="its" style="flex:1 1 100%">${rwIcons(x.rw)}</div>
      <div style="flex:1;display:flex;align-items:center;gap:4px;font:700 12px Manrope,system-ui;color:#5a3a1a">${x.st?x.h.map(id=>`<img src="${heroImg(id)}" style="width:28px;height:28px;border-radius:50%;object-fit:cover;object-position:50% 15%;border:2px solid ${ITC[x.t]}">`).join(''):`Героев: ${x.need} · ${x.dur>=60?x.dur/60+' ч':x.dur+' мин'}`}${go?`<b class="ct" data-i="${i}" style="margin-left:6px">${fmtT(x.st+x.dur*60000-Date.now())}</b>`:''}</div>
      ${done?`<button class="btn gold sm" data-c="${i}">Забрать</button>`:go?`<button class="btn sm pink" data-s="${i}">Ускорить · <span class="sg" data-i="${i}">${Math.max(5,Math.ceil((x.st+x.dur*60000-Date.now())/300000))}</span> ${ICON.svg('gem','ri')}</button>`:`<button class="btn sm cyan" data-g="${i}">Отправить</button>`}</div></div>`}).join('')}</div></div>${claimDock(ready().length)}`;
    $('.reward-body',o).scrollTop=scroll;
    $('.claim-all',o).onclick=()=>claim(ready());
    $('.back',o).onclick=close;
    $('.rf',o).onclick=()=>{if(S.gems<20){toast('Не хватает алмазов');return}S.gems-=20;C.list=C.list.map(x=>x.st?x:newOrder());SFX.click();save();renderTop();render()};
    o.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const x=C.list[+b.dataset.g],bz=busy();const free=Object.keys(S.heroes).filter(id=>!bz.includes(id)).sort((a,b)=>powerOf(heroStats(b))-powerOf(heroStats(a)));
      if(free.length<x.need){toast('Нет свободных героев — дождись возвращения');return}x.h=free.slice(0,x.need);x.st=Date.now();SFX.click();save();render()});
    o.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const x=C.list[+b.dataset.s];const c=Math.max(5,Math.ceil((x.st+x.dur*60000-Date.now())/300000));if(S.gems<c){toast('Не хватает алмазов');return}S.gems-=c;x.st=Date.now()-x.dur*60000;save();renderTop();render()});
    o.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>claim([+b.dataset.c]))};
  render();tm=setInterval(()=>{if(!o.isConnected){clearInterval(tm);return}let re=false;o.querySelectorAll('.ct').forEach(e=>{const x=C.list[+e.dataset.i];const left=x.st+x.dur*60000-Date.now();if(left<=0)re=true;e.textContent=fmtT(left)});o.querySelectorAll('.sg').forEach(e=>{const x=C.list[+e.dataset.i];e.textContent=Math.max(5,Math.ceil((x.st+x.dur*60000-Date.now())/300000))});if(re)render()},1000)}

function openForge(){let tab='imp';
  const o=el(`<div class="gacha fx2" style="background:linear-gradient(rgba(10,4,30,.05),rgba(10,4,30,.2) 35%,rgba(10,4,30,.5)),url(art/bg_shardforge.webp) center top/cover !important"></div>`);$('#app').appendChild(o);
  const render=()=>{const I=inv();let body='';
    if(tab==='rs'){const st=rshStars(),rb=rshBonus();
      body=`<div class="mut" style="text-align:center;margin:0 12px 8px;color:#fff;text-shadow:0 1px 2px #000">Осколки Разлома усиливают <b>всех героев</b>. Фрагменты — в Разломе и курьерских заказах.</div><div class="srw" style="margin-bottom:10px"><div class="srh">Коллекции-пары · бонус всему отряду</div><div style="padding:6px 10px 8px">${RCOL.map(c=>{const l=rcolLvl(c);return`<div style="display:flex;align-items:center;gap:6px;margin:4px 0;${l?'':'opacity:.55'}">${itemBig(2,c.a,30,!st[c.a])}<b style="color:#5a3a1a">+</b>${itemBig(2,c.b,30,!st[c.b])}<div style="flex:1;font:700 12px/1.3 Manrope,system-ui;color:#5a3a1a">${c.n}<br><span style="color:${l?'#2a8a3a':'#8a6a4a'}">${l?c.d(l)+' (ур. '+l+')':'Открой оба осколка · '+c.d(1)+' за ★'}</span></div></div>`}).join('')}</div></div>`+RSH.map((x,t)=>{const s=st[t],need=RSH_COST[s],have=I['rs'+t]||0;
        return`<div class="srw ${s<6&&have>=need?'ready':''}"><div class="srh" style="display:flex"><span class="sp">${x.n}</span><span style="color:#ffd84a;letter-spacing:1px">${'★'.repeat(s)}<span style="opacity:.3">${'★'.repeat(6-s)}</span></span></div>
        <div class="srb" style="gap:8px">${itemBig(2,t,54,!s)}<div style="flex:1;font:700 12px Manrope,system-ui;color:#5a3a1a">Бонус: <b style="color:${ITC[t]}">${s?(x.s==='spd'?'+'+Math.round(x.b*s):pct(x.b*s)):'—'} ${x.d}</b><br>${s<6?`Фрагменты: <b>${have}/${need}</b><div class="bar" style="margin-top:3px;height:6px"><i style="width:${Math.min(100,have/need*100)}%"></i></div>`:'Максимум'}</div>
        ${s<6?`<button class="btn sm ${have>=need?'gold':'gray'}" data-r="${t}">${s?'Усилить':'Открыть'}</button>`:''}</div></div>`}).join('')}
    else{const imp=tab==='imp',row=imp?0:1,pre=imp?'imp':'chip',R=imp?IMP_CRAFT:CHIP_CRAFT;
      body=`<div class="mut" style="text-align:center;margin:0 12px 8px;color:#fff;text-shadow:0 1px 2px #000">${imp?'Импланты: 2 слота у героя, дают % к АТК и ХП. Создание: 3 одинаковых → 1 выше.':'Чипы: 3 слота у героя, дают % к ЗАЩ и шанс крита. Плавка: 5 одинаковых → 1 выше.'} Надеваются кнопкой «Надеть лучшее» в карточке героя.</div>`+ITIER.map((n,t)=>{const have=I[pre+t]||0,can=t<5&&have>=R.n&&S.gold>=R.g(t);
        return`<div class="srw ${can?'ready':''}"><div class="srh" style="display:flex"><span class="sp" style="color:${t?'':''}">${RES[pre+t].n}</span><b>×${have}</b></div>
        <div class="srb" style="gap:8px">${itemBig(row,t,54,!have)}<div style="flex:1;font:700 12px Manrope,system-ui;color:#5a3a1a">${imp?`<b style="color:${ITC[t]}">${pct(IMP_V[t])}</b> АТК и ХП`:`<b style="color:${ITC[t]}">${pct(CHIP_DEF[t])}</b> ЗАЩ · <b style="color:${ITC[t]}">${pct(CHIP_CR[t])}</b> крит`}${t<5?`<br>${R.n} шт. + ${ICON.svg('coin','ri')} ${fmt(R.g(t))}`:''}</div>
        ${t<5?`<button class="btn sm ${can?'gold':'gray'}" data-k="${t}">${imp?'Создать':'Сплавить'}</button>`:''}</div></div>`}).join('')}
    o.innerHTML=`<div class="row" style="padding:10px"><button class="btn sm gray back">← Назад</button><span class="sp"></span></div><div class="ftitle">Кузница</div>
      <div class="row" style="justify-content:center;gap:6px;margin-bottom:10px">${[['imp','Импланты'],['chip','Чипы'],['rs','Осколки']].map(([k,n])=>`<button class="btn sm ${tab===k?'pink':'gray'}" data-t="${k}">${n}</button>`).join('')}</div>
      <div style="padding:0 10px 20px">${body}</div>`;
    $('.back',o).onclick=()=>{o.remove();refresh()};
    o.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;SFX.click();render()});
    o.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const t=+b.dataset.k,imp=tab==='imp',pre=imp?'imp':'chip',R=imp?IMP_CRAFT:CHIP_CRAFT;const I=inv();
      if((I[pre+t]||0)<R.n){toast(`Нужно ${R.n} шт.`);return}if(S.gold<R.g(t)){toast('Не хватает золота');return}
      I[pre+t]-=R.n;S.gold-=R.g(t);I[pre+(t+1)]=(I[pre+(t+1)]||0)+1;SFX.ur&&SFX.ur();toast(`Получено: ${RES[pre+(t+1)].n}!`);save();renderTop();render()});
    o.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const t=+b.dataset.r,st=rshStars(),I=inv(),need=RSH_COST[st[t]];
      if((I['rs'+t]||0)<need){toast('Не хватает фрагментов');return}I['rs'+t]-=need;st[t]++;SFX.ur&&SFX.ur();toast(`${RSH[t].n}: ${st[t]}★!`);save();renderTop();render()})};
  render()}
function addPxp(v){S.pxp+=v;let need=S.plvl*120;while(S.pxp>=need){S.pxp-=need;S.plvl++;need=S.plvl*120;toast('Уровень аккаунта '+S.plvl+'! +100 💎');S.gems+=100}}
function quest(k,n=1){ensureDaily();S.daily.q[k]=(S.daily.q[k]||0)+n;save()}
const VIP_THRESHOLDS=[0,100,500,1500,4000,9000,18000,35000,60000,100000];
const VIP_GEM_PRICES=[500,1000,2000,4000,7000,11000,16000,24000,35000];
function vipXP(){return Math.max(0,Number(S.vipSpent)||0)+Math.max(0,Number(S.vipEarned)||0)}
function vipLevel(){let l=0;VIP_THRESHOLDS.forEach((v,i)=>{if(vipXP()>=v)l=i});return l}
function vipGemPrice(){const v=vipLevel();return v>=9?0:Math.max(1,Math.ceil(VIP_GEM_PRICES[v]*(VIP_THRESHOLDS[v+1]-vipXP())/(VIP_THRESHOLDS[v+1]-VIP_THRESHOLDS[v])))}

// AFK
function afkRates(){const s=S.stage,v=1+vipLevel()*.05;return{gold:(40+s*14)*v,exp:(30+s*11)*v,gems:(s>5?0.25:0.1)*v}} // per minute
function afkPending(){const mins=Math.max(0,Math.min((Date.now()-S.afkT)/60000,12*60));const r=afkRates();return{mins,gold:r.gold*mins,exp:r.exp*mins,gems:Math.floor(r.gems*mins),gear:Math.floor(mins/45)}}
function rollGear(stage){const keys=GEAR_SLOTS.map(s=>s.k);const base=Math.min(5,Math.floor(stage/14));let t=base;const r=Math.random();if(r<.15&&t<5)t++;else if(r>.8&&t>0)t--;return pick(keys)+t}

// ---------- enemies ----------
const MON=[{t:'slime',n:'Вирус-Слайм',cls:'tank'},{t:'bot',n:'Спам-Бот',cls:'arch'},{t:'bat',n:'Баг-Мышь',cls:'war'},{t:'golem',n:'Брандмауэр',cls:'tank'},{t:'ghost',n:'Призрак Кэша',cls:'mage'}];
const ECOL={fire:'#ff6a3d',storm:'#3ad1ff',void:'#9a4aff',light:'#ffd84a'};
const GENERIC_ULT={war:{n:'Сокрушение',t:'single',m:3},tank:{n:'Панцирь',t:'shield',m:.8},mage:{n:'Взрыв Кода',t:'aoe',m:1.6},arch:{n:'Шквал',t:'multi',m:.9,hits:4},sup:{n:'Патч',t:'heal',m:1.5}};
function seeded(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function monsterUnit(lvl,boss,elOverride,R=Math.random){
  const pk=a=>a[Math.floor(R()*a.length)];const m=pk(MON),el=elOverride||pk(Object.keys(ELEM)),c=CLS[m.cls];const r=boss?2.6:1;const lm=1+(lvl-1)*.095;
  return{lvl,name:(boss?'Король ':'')+m.n,mon:m.t,col:ECOL[el],el,cls:m.cls,rar:boss?'UR':'R',ult:boss?{n:'Перезагрузка Мира',t:'aoe',m:1.8,st:'stun',ch:.35}:GENERIC_ULT[m.cls],
    st:{hp:Math.round(c.hp*r*lm*(boss?2.2:1)),atk:Math.round(c.atk*r*.95*lm),def:Math.round(c.def*r*(1+(lvl-1)*.05)),res:Math.round(c.def*r*(1+(lvl-1)*.05)*c.rm),spd:c.spd+Math.floor(R()*10)-5,crit:.08,pen:0},boss};
}
function stageEnemies(stage){
  const lvl=1+Math.floor(stage*1.12),boss=stage%10===0,n=Math.min(5,2+Math.floor(stage/3));
  const R=seeded(stage*7919+13);const arr=[];for(let i=0;i<n;i++)arr.push(monsterUnit(lvl,boss&&i===0,null,R));
  return arr;
}
function heroUnitOf(id,ov){const d=HMAP[id];return{lvl:ov&&ov.lvl||(S.heroes[id]||{}).lvl||1,name:d.name,hid:id,el:d.el,cls:d.cls,rar:d.rar,ult:ov?d.ult:awUlt(id,d.ult),st:heroStats(id,ov)}}
function botTeam(power){ // random hero team approx power
  const pool=HEROES.slice();const team=[];const lvl=Math.max(1,Math.round(Math.pow(power/5,.5)/9));
  for(let i=0;i<5;i++){const d=pick(pool);pool.splice(pool.indexOf(d),1);const ov={lvl:clamp(lvl+ri(-3,3),1,300),star:HeroRank.starter+Math.min(5,Math.floor(lvl/30)),gear:{}};team.push(heroUnitOf(d.id,ov))}
  // scale to match power
  const p=team.reduce((a,u)=>a+powerOf(u.st),0),k=power/p;team.forEach(u=>{u.st.hp=Math.round(u.st.hp*k);u.st.atk=Math.round(u.st.atk*k);u.st.def=Math.round(u.st.def*Math.sqrt(k))});
  return team;
}
function playerTeamUnits(){return S.team.filter(Boolean).map(id=>heroUnitOf(id))}
function spriteUnit(id,sideCore){if(!id)return null;const d=SMAP[id],s=S.sprites[id]||{star:1};return{id,d,star:s.star,core:sideCore}}
// ===== BATTLE =====
const SFX=(()=>{let ac=null;function ctx(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return ac}
  function tone(f,d,type='square',v=.05,slide=0){if(S?.muted||S?.fxVolume===0)return;v*=(S?.fxVolume??65)/65;const a=ctx();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),a.currentTime+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}}
  return{hit:()=>tone(160,.08,'square',.03,-80),crit:()=>{tone(320,.12,'sawtooth',.04,-200)},ult:()=>{tone(220,.35,'sawtooth',.05,600)},heal:()=>tone(660,.2,'sine',.04,300),win:()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.18,'square',.04),i*110))},lose:()=>{[392,330,262].forEach((f,i)=>setTimeout(()=>tone(f,.25,'triangle',.05),i*160))},click:()=>tone(880,.04,'square',.02),gacha:()=>{[400,500,600,800,1000,1300].forEach((f,i)=>setTimeout(()=>tone(f,.12,'triangle',.04),i*70))},ur:()=>{[784,988,1175,1568].forEach((f,i)=>setTimeout(()=>tone(f,.3,'sine',.06),i*120))}}})();

const Battle=(()=>{
  let tags=[],totalDmg=0,totEl=null;let cv,g,W,H,DPR,units=[],fx=[],floats=[],parts=[],running=false,headless=false,speed=1,bgCanvas=null,bgType='street',sprites={a:null,e:null},shake=0,flash=null,roundNo=0,maxRounds=15,ov,hudRound,meterEl;
  let sceneVersion=0;
  function later(effect,delay){
    const version=sceneVersion;
    setTimeout(()=>{if(version===sceneVersion&&running&&!headless)effect()},delay);
  }
  const fxLabels=['Эффекты','Меньше эффектов','Без частиц'];
  const now=()=>performance.now();
  const pendingSteps=new Set();
  const wait=ms=>headless||ms<=0?Promise.resolve():new Promise(resolve=>{
    const timer=setTimeout(finish,Math.max(0,ms/speed));
    pendingSteps.add(finish);
    function finish(){clearTimeout(timer);pendingSteps.delete(finish);resolve()}
  });

  function makeBg(type){const c=LOC.render(type,W,H);rifts=LOC.makeRifts(W,H,bgOpt.rifts??2,[c.pal.n1,'#ff3d8a','#00ffc8']);return c}
  let amb={},rifts=null,bgOpt={},locSt={};
  const clanArt=new Map();
  // ---------- unit ----------
  function mkUnit(u,side,i,buffs){
    const st=Object.assign({},u.st);
    if(buffs){if(buffs.atk)st.atk*=1+.2*buffs.atk;if(buffs.hp)st.hp*=1+.25*buffs.hp;if(buffs.crit)st.crit+=.2*buffs.crit;if(buffs.spd)st.spd+=15*buffs.spd}
    if(u.clanArt&&!clanArt.has(u.clanArt)){
      const image=new Image();image.src=u.clanArt;clanArt.set(u.clanArt,image);
    }
    const art=u.clanArt?clanArt.get(u.clanArt):u.hid?(side==='a'?ART.get('hb:'+u.hid,()=>ART.heroBack(HMAP[u.hid])):ART.get('h:'+u.hid,()=>ART.hero(HMAP[u.hid]))):ART.get('m:'+u.mon+u.col,()=>ART.monster(u.mon,u.col));
    const o={...u,side,idx:i,st,maxhp:Math.round(st.hp),hp:Math.round(st.hp),energy:buffs&&buffs.energy?50:0,s:{},art,dmg:0,heal:0,dead:false,x:0,y:0,ax:0,ay:0,anim:null,hitT:-Infinity,appear:now()+1150+i*110+(side==='e'?260:0)};
    if(u.hpFrac!=null){o.hp=Math.round(o.maxhp*u.hpFrac);if(o.hp<=0){o.hp=0;o.dead=true}}
    return o;
  }
  let ground,fxMode=0,requestedSpeed=1,slowFrames=0,lastDraw=0,lightUntil=0,lastMeter='',battleRAF=0;
  const footRadius=u=>W*(u.boss?.067:.053);
  function floorPoint(x,y,u){
    return ground.project(x,y,u?footRadius(u):0);
  }
  function layout(){
    ground=BattleLayout.floor(bgType,W,H,LOC.BGIMG[bgType]);
    for(const side of ['a','e']){
      const list=units.filter(u=>u.side===side).sort((p,q)=>CLS[q.cls].front-CLS[p.cls].front);
      const frontCount=list.length<=2?list.length:Math.min(2,Math.ceil(list.length/2.5));
      const slots=ground.formation(side,frontCount,list.length-frontCount,Math.max(0,...list.map(footRadius)));
      list.forEach((u,i)=>{
        const {x,y,row}=slots[i];
        u.x=u.renderX=x;
        u.y=u.renderY=y;
        u.row=row;
      });
    }
    const occupied=units.map(u=>{
      const height=unitH(u);
      return {x:u.x,y:u.y,height,halfWidth:height*.49};
    });
    for(const side of ['a','e']){
      const sp=sprites[side];
      if(!sp)continue;
      sp.height=Math.min(W,H*.6)*.104*(ART_FILES.sprite[sp.d.id]||1);
      const {x,y}=ground.companion(side,sp.height,occupied);
      sp.x=x;sp.y=y;sp.side=side;
      occupied.push({x,y,height:sp.height,halfWidth:sp.height*.59});
    }
  }
  function updatePositions(t){
    for(const u of units){
      let x=u.x,y=u.y;
      const motion=u.anim;
      u.visual=u.performance&&!u.dead?heroVisual(u.performance,t):null;
      if(u.visual){({x,y}=u.visual)}
      else if(motion){
        const p=Math.min(1,Math.max(0,(t-motion.t0)/motion.dur));
        const ease=q=>q*q*(3-2*q);
        if(p>=1)u.anim=null;
        else{
          const arrival=p<STRIKE_START;
          const returning=p>STRIKE_END;
          const phase=arrival?p/STRIKE_START:returning?(p-STRIKE_END)/(1-STRIKE_END):1;
          const travel=arrival?ease(phase):returning?1-ease(phase):1;
          x+=(motion.tx-u.x)*travel;y+=(motion.ty-u.y)*travel;
          u.runP=arrival||returning;u.returning=returning;
          if(u.runP){
            const distance=Math.hypot(motion.tx-u.x,motion.ty-u.y);
            const walked=distance*(returning?1-travel:travel);
            u.stepClock=CombatAnimation.strideTime(walked,unitH(u),returning?'walk':'run');
          }
          u.atkP=(p-STRIKE_START)/(STRIKE_END-STRIKE_START);
        }
      }
      if(u.aim&&u.aim.until<=t)u.aim=null;
      const point=floorPoint(x,y,u);
      u.renderX=point.x;
      u.renderY=point.y;
    }
  }
  const alive=side=>units.filter(u=>u.side===side&&!u.dead);
  const foe=s=>s==='a'?'e':'a';
  const groundX=u=>u.renderX??u.x;
  const groundY=u=>u.renderY??u.y;
  function nearestOpponent(u){
    let target,nearest=Infinity;
    for(const enemy of units){
      if(enemy.dead||enemy.side===u.side)continue;
      const distance=(groundX(enemy)-groundX(u))**2+(groundY(enemy)-groundY(u))**2;
      if(distance<nearest){target=enemy;nearest=distance}
    }
    return target;
  }
  function battleDirection(u,target=u.aim?.unit||nearestOpponent(u)){
    const dx=target?groundX(target)-groundX(u):0;
    const dy=target?groundY(target)-groundY(u):u.side==='a'?-1:1;
    const angle=dx||dy?Math.atan2(dy,dx):u.aim?.angle??(u.side==='a'?-Math.PI/2:Math.PI/2);
    return dx||dy?{dx,dy,angle}:{dx:Math.cos(angle),dy:Math.sin(angle),angle};
  }
  function preloadFighter(id,view,groups){
    if(id!=='aurielle')return CombatAnimation.preload(id,view,groups);
    const whiteGroups=groups?.filter(group=>group!=='motion');
    return Promise.all([
      CombatAnimation.preload('sister-vespera',view,groups),
      CombatAnimation.preload('sister-aurielle',view,whiteGroups)
    ]);
  }
  function aimAt(u,target,duration,groups){
    if(!target||headless)return null;
    const direction=battleDirection(u,target);
    const changed=u.aim?.unit!==target;
    u.aim={unit:target,angle:direction.angle,until:Math.max(changed?0:u.aim.until,now()+duration/speed)};
    if(u.hid){
      const facing=CombatAnimation.facing(u.hid,direction.dx,direction.dy,u.facing);
      if(changed||groups)preloadFighter(u.hid,facing.view,groups);
    }
    return direction;
  }

  // ---------- fx helpers ----------
  function float(x,y,text,color,size=1){if(headless)return;floats.push({x:x+rnd(-12,12)*DPR,y,text,color,t0:now(),dur:1000/Math.sqrt(speed),size})}
  function burst(x,y,color,n=14,pw=1){if(headless||fxMode===2)return;for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(1.5,5)*DPR*pw;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5*DPR,t0:now(),life:rnd(350,750),color,sz:rnd(2,4.5)*DPR})}}
  async function proj(a,b,color,kind='orb'){
    if(headless)return;
    if(a.hid&&a.aim?.unit!==b){
      aimAt(a,b,460,['clash']);
      await wait(120);
      if(headless)return;
    }
    const dur=260,direction=aimAt(a,b,dur+130);
    const height=unitH(a),muzzle=a.hid&&a.cls==='arch'?.25:.13;
    if(a.hid==='volta')kind='rail';
    fx.push({k:'proj',x0:groundX(a)+Math.cos(direction.angle)*height*muzzle,
      y0:groundY(a)-height*.58+Math.sin(direction.angle)*height*muzzle,
      x1:groundX(b),y1:groundY(b)-unitH(b)*.52,t0:now(),dur:dur/speed,color,kind});
    await wait(dur);
  }
  function ring(x,y,color,r=60,dur=450){if(headless)return;fx.push({k:'ring',x,y,color,r:r*DPR,t0:now(),dur:dur/speed})}
  function beam(x,color,y){if(headless)return;fx.push({k:'beam',x,y:y==null?H*.6:y,color,t0:now(),dur:500/speed})}
  const fighterHeight=()=>Math.min(W*.178,H*.115);
  const uw=u=>unitH(u)*(u.hid?.77:1);
  const unitH=u=>u.height??fighterHeight()*(u.clanBoss?1.53:1);
  function slash(x,y,col,angle){if(headless)return;fx.push({k:'slash',x,y,color:col,t0:now(),dur:300/speed,rot:angle})}


  let cam=null,dimT=0;
  function zoomTo(x,y,z,dur){if(headless)return;cam={x,y,z,t0:now(),dur:dur/speed}}
  function sparkle(x,y,col,n=10,up=1,spread=40){if(headless)return;for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(.6,2.6)*DPR;parts.push({st:1,x:x+rnd(-spread,spread)*DPR,y:y+rnd(-spread*.5,spread*.5)*DPR,vx:Math.cos(a)*v*.6,vy:-rnd(.8,3)*DPR*up,g:-.02,t0:now(),life:rnd(700,1300),color:col,sz:rnd(4,9)*DPR,rot:rnd(0,3)})}}
  function nova(x,y,col,r=120,dur=700){if(headless)return;fx.push({k:'nova',x,y,color:col,r:r*DPR,t0:now(),dur:dur/speed,a0:rnd(0,6.28)})}
  function pillar(x,y,col,dur=800){if(headless)return;fx.push({k:'pillar',x,y,color:col,t0:now(),dur:dur/speed})}
  function zig(x0,y0,x1,y1,d,out){if(d<=0){out.push([x1,y1]);return}const mx=(x0+x1)/2+rnd(-1,1)*Math.hypot(x1-x0,y1-y0)*.18,my=(y0+y1)/2+rnd(-1,1)*Math.hypot(x1-x0,y1-y0)*.06;zig(x0,y0,mx,my,d-1,out);zig(mx,my,x1,y1,d-1,out)}
  function bolt(x0,y0,x1,y1,col,dur=320){if(headless)return;const mk=()=>{const m=[[x0,y0]];zig(x0,y0,x1,y1,5,m);const br=[];for(let i=0;i<3;i++){const a=m[Math.floor(rnd(.2,.7)*m.length)];const b=[[a[0],a[1]]];zig(a[0],a[1],a[0]+rnd(-50,50)*DPR,a[1]+rnd(25,70)*DPR,3,b);br.push(b)}return{m,br}};fx.push({k:'bolt',mk,cur:mk(),nx:0,color:col,t0:now(),dur:dur/speed})}
  function meteor(x,y,col,dur=520){if(headless)return;fx.push({k:'meteor',x,y,color:col,t0:now(),dur:dur/speed,dx:rnd(.5,.9)})}
  function vortex(x,y,col,dur=900){if(headless)return;fx.push({k:'vortex',x,y,color:col,t0:now(),dur:dur/speed})}
  function hexdome(x,y,r,col,dur=1100){if(headless)return;fx.push({k:'hex',x,y,r,color:col,t0:now(),dur:dur/speed})}
  function charge(u,col){if(headless)return;const y=u.y-unitH(u)*.5;pillar(u.x,u.y,col,900);nova(u.x,y,col,90,600);ring(u.x,u.y,col,80,700);for(let i=0;i<26;i++){const a=rnd(0,6.28),R=rnd(80,140)*DPR;parts.push({st:1,x:u.x+Math.cos(a)*R,y:y+Math.sin(a)*R*.7,vx:-Math.cos(a)*R/34,vy:-Math.sin(a)*R*.7/34,g:0,t0:now(),life:560,color:i%3?col:'#fff',sz:rnd(4,8)*DPR,rot:rnd(0,3)})}}
  function elemHit(t,col,el,big){if(headless)return;const y=t.y-unitH(t)*.5;
    if(el==='fire'){meteor(t.x,y,col);later(()=>{burst(t.x,y,'#ffb43a',22,1.6);burst(t.x,y,col,16,1.2);ring(t.x,t.y,'#ffb43a',70,500)},300/speed)}
    else if(el==='storm'){const top=y-unitH(t)*1.6;bolt(t.x+rnd(-18,18)*DPR,top,t.x,y,col);burst(t.x,y,col,16,1.3);sparkle(t.x,y,'#e8fbff',6,1,22)}
    else if(el==='void'){vortex(t.x,y,col);burst(t.x,y,'#ff3dd2',14,1.1)}
    else{pillar(t.x,t.y,col,700);sparkle(t.x,y,'#fff3a0',10,1,30)}
    nova(t.x,y,col,big?110:70,big?650:450);sparkle(t.x,y,col,big?10:5,1,24)}

  // ---------- combat math ----------
  function synergy(side){const c={};alive(side).forEach(u=>c[u.el]=(c[u.el]||0)+1);const m=Math.max(0,...Object.values(c));return m>=5?.3:m>=4?.2:m>=3?.1:0}
  let syn={a:0,e:0},buffsA=null,won=false;
  function calc(att,def,mult,tru,damageType){
    let atk=att.st.atk*(1+syn[att.side]);if(att.s.atkUp>0)atk*=1.3;if(att.s.weak>0)atk*=.75;
    const dt=tru?'tru':(damageType||CLS[att.cls]?.dt||'phys');const dv=dt==='tru'?0:(dt==='mag'?(def.st.res??def.st.def):def.st.def)*(1-(att.st.pen||0));
    let v=atk*mult*(1-dv/(dv+380));
    let adv=0;if(ELEM[att.el]&&ELEM[att.el].beats===def.el){v*=1.3;adv=1}else if(ELEM[def.el]&&ELEM[def.el].beats===att.el){v*=.85;adv=-1}
    if(def.s.fragile>0)v*=1.25;const crit=Math.random()<att.st.crit;if(crit)v*=1.6;v*=rnd(.93,1.07);
    return{v:Math.max(1,Math.round(v)),crit,adv,dt};
  }
  function damage(src,t,r,label){
    if(t.dead)return;
    const absorbed=Math.min(t.s.shield||0,r.v);
    const v=Math.min(t.hp,r.v-absorbed);
    if(absorbed){
      t.s.shield-=absorbed;
      t.guard={t0:now(),dur:460/speed};
      float(groundX(t),groundY(t)-unitH(t)-10*DPR,'Щит '+fmt(absorbed),'#9fd8ff',.8);
    }
    t.hp-=v;src.dmg+=v;t.energy=Math.min(100,t.energy+8);
    t.hitT=v?now():-Infinity;
    if((src.hid||src.mon)&&!t.active&&!t.anim&&!t.cast)aimAt(t,src,v?400:460,['clash']);
    if(v)float(groundX(t),groundY(t)-unitH(t)*.8,(r.crit?'Крит ':'')+(r.dt==='tru'?'Чистый ':'')+'-'+fmt(v),r.crit?'#ff3b3b':(label||(r.dt==='mag'?'#c9a2ff':r.dt==='tru'?'#fff6a0':'#ffd0a0')),r.crit?1.45:r.dt==='tru'?1.25:1.05);totalDmg+=src.side==='a'?v:0;
    if(r.adv===1)float(groundX(t),groundY(t)-unitH(t)*1.15,'▲','#7aff9a',.7);
    const critical=Boolean(v&&r.crit);
    if(!src.companion)burst(groundX(t),groundY(t)-unitH(t)*.5,v?(ELEM[src.el]?.c||'#fff'):'#a6e1ff',critical?18:8);
    if(!headless){critical?SFX.crit():SFX.hit();if(critical&&!src.companion){shake=9*DPR;nova(groundX(t),groundY(t)-unitH(t)*.5,'#ffe27a',80,380);sparkle(groundX(t),groundY(t)-unitH(t)*.5,'#fff1a8',6,1,20)}}
    if(src.side==='a'&&buffsA&&buffsA.leech){heal(src,r.v*.15*buffsA.leech,true)}
    if(t.side==='a'&&buffsA&&buffsA.thorns&&!src.dead&&src!==t){src.hp-=Math.round(r.v*.2);if(src.hp<=0)kill(src)}
    if(t.hp<=0)kill(t);
  }
  function kill(t){if(t.dead)return;t.hp=0;t.dead=true;t.deadT=now();t.anim=null;t.cast=null;t.performance=null;t.aim=null;burst(groundX(t),groundY(t)-unitH(t)*.5,'#ff3d5a',26,1.4);float(groundX(t),groundY(t)-unitH(t)*1.2,'K.O.','#ff3d5a',1.3)}
  function heal(t,v,quiet){if(t.dead)return;v=Math.min(t.maxhp-t.hp,Math.round(v));if(v<=0)return;t.hp+=v;t.heal=(t.heal||0)+v;if(!quiet){float(groundX(t),groundY(t)-unitH(t)*.9,'+'+fmt(v),'#5aff8a');burst(groundX(t),groundY(t)-unitH(t)*.5,'#5aff8a',6,.6)}}
  function applyStatus(t,st,ch,src){if(!st||t.dead||Math.random()>ch)return;
    if(st==='stun'){t.s.stun=1;float(t.x,t.y-unitH(t)*1.3,'Оглушён','#ffd84a',.8)}
    if(st==='burn'){t.s.burn={t:2,v:Math.round(src.st.atk*.45)};float(t.x,t.y-unitH(t)*1.3,src.el==='void'?'Проклятие':'Горение',src.el==='void'?'#c07aff':'#ff8a3d',.8)}
    if(st==='fragile'){t.s.fragile=2;float(t.x,t.y-unitH(t)*1.3,'Хрупкость','#ff7ab8',.8)}
    if(st==='weak'){t.s.weak=2;float(t.x,t.y-unitH(t)*1.3,'Ослаблен','#aaa',.8)}
  }
  function lowest(side){return alive(side).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0]}
  function frontTarget(side){const al=alive(side);const f=al.filter(u=>u.row==='f');return pick(f.length?f:al)}

  // ---------- actions ----------
  function grantShield(u,amount){
    u.s.shield=(u.s.shield||0)+amount;
    u.guard={t0:now(),dur:460/speed};
  }
  const LUNGE_MS=1130, STRIKE_START=.30, STRIKE_END=.71;
  const STRIKE_IMPACT=STRIKE_START+(STRIKE_END-STRIKE_START)*.42;
  async function lunge(u,t){
    const {dx,dy}=battleDirection(u,t),distance=Math.hypot(dx,dy)||1;
    const reach=Math.min(distance*.8,(uw(t)+uw(u))*.49);
    aimAt(u,t,LUNGE_MS+140,['motion','clash']);
    await wait(120);
    if(u.hid)preloadFighter(u.hid,CombatAnimation.facing(u.hid,-dx,-dy).view,['motion']);
    const stop=floorPoint(groundX(t)-dx/distance*reach,groundY(t)-dy/distance*reach,u);
    u.anim={t0:now(),dur:LUNGE_MS/speed,tx:stop.x,ty:stop.y};
    await wait(LUNGE_MS*STRIKE_IMPACT);
  }
  async function rangedShot(u,target,kind){
    const duration=560;
    aimAt(u,target,duration+80,['clash']);
    await wait(130);
    u.cast={t0:now(),dur:duration/speed};
    await wait(175);
    await proj(u,target,ELEM[u.el].c,kind);
  }
  async function basic(u){
    const E=foe(u.side);if(!alive(E).length)return;
    if(u.cls==='war'||u.cls==='tank'){
      const t=frontTarget(E);
      await lunge(u,t);
      slash(groundX(t),groundY(t)-unitH(t)*.5,ELEM[u.el].c,battleDirection(u,t).angle);
      damage(u,t,calc(u,t,u.cls==='tank'?.85:1.05));
      if(u.cls==='tank'&&!u.dead)grantShield(u,Math.round(u.maxhp*.05));
      await wait(LUNGE_MS*(STRIKE_END-STRIKE_IMPACT));
    }else if(u.cls==='arch'){
      const t=pick(alive(E));
      await rangedShot(u,t,'bolt');
      damage(u,t,calc(u,t,1.05));
    }else if(u.cls==='mage'){
      const t=pick(alive(E));
      await rangedShot(u,t,'orb');
      damage(u,t,calc(u,t,1));
      const others=alive(E).filter(target=>target!==t);
      if(others.length){
        const secondary=pick(others);
        damage(u,secondary,calc(u,secondary,.35));
      }
    }else{
      const t=pick(alive(E));
      await rangedShot(u,t,'orb');
      damage(u,t,calc(u,t,.6));
      const ally=lowest(u.side);
      if(ally){heal(ally,u.st.atk*.9);if(!headless)SFX.heal()}
    }
    u.energy=Math.min(100,u.energy+(u.cls==='sup'?38:32));
  }
  const BIGART=['aurielle','lunelle','chrono','veira','silas','kairos','sol','astra','bastion','cipher','glitch','grom','lyra','mila','murr','nyx','phoenix','pixel','pyro','rain','raven','scrap','tesla','volta','zhar'];
  async function cutin(u){
    if(headless)return;SFX.ult();const d=u.hid?HMAP[u.hid]:null;const el=document.createElement('div');el.className='ucin '+u.side;const ec=ELEM[u.el].c;el.style.setProperty('--ec',ec);const dur=1.45/speed;el.style.setProperty('--sp',dur+'s');
    const img=u.hid&&BIGART.includes(u.hid)?'art/big/'+u.hid+'.webp':(u.hid?ART.url('h:'+u.hid,()=>ART.hero(d)):ART.url('m:'+u.mon+u.col,()=>ART.monster(u.mon,u.col)));
    let sk='';for(let i=0;i<9;i++)sk+=`<span class="ust" style="left:0;width:${(80+Math.random()*160)|0}px;top:${(33+Math.random()*36).toFixed(1)}%;animation-delay:-${(Math.random()*.5).toFixed(2)}s"></span>`;let st='';for(let i=0;i<14;i++)st+=`<i style="left:${(Math.random()*96).toFixed(1)}%;top:${(8+Math.random()*80).toFixed(1)}%;animation-delay:${(Math.random()*.6).toFixed(2)}s;scale:${(.4+Math.random()*1.1).toFixed(2)}"></i>`;
    el.innerHTML=`<div class="ubg"></div><div class="ray"></div><div class="slab"></div><img class="uh" src="${img}" alt="">${sk}<img src="${img}" alt="">${st}<div class="unm"><small>${u.name}</small><b>${u.ult.n}</b></div><div class="uwf"></div>`;
    const ci=el.querySelector('img');if(!ci.complete){await Promise.race([new Promise(r=>{ci.onload=r;ci.onerror=r}),new Promise(r=>setTimeout(r,600))])}if(ci.decode)await Promise.race([ci.decode().catch(()=>{}),new Promise(r=>setTimeout(r,250))]);ov.appendChild(el);
    if(navigator.vibrate)try{navigator.vibrate([20,40,30])}catch(e){}
    await wait(dur*1000*speed*.92);el.remove();
  }
  async function ultimate(u,ult,isSprite){
    const E=foe(u.side),A=u.side;ult=ult||u.ult;if(!isSprite){await cutin(u);S.stats.ults++}
    if(!isSprite){
      const primary=ult.t==='single'?lowest(E):ult.t==='row'?alive(E).find(t=>t.row==='b'):nearestOpponent(u);
      aimAt(u,primary,1240,['power']);
    }
    const col=ELEM[u.el]?ELEM[u.el].c:'#fff';if(!isSprite)u.cast={t0:now(),dur:1100/speed,big:true};if(!headless&&!isSprite){charge(u,col);zoomTo(u.x,u.y-unitH(u)*.5,1.08,900);dimT=now()+1500/speed;await wait(320)}if(!headless&&!isSprite&&ult&&ult.n)tags.push({x:u.x,y:u.y-unitH(u)*1.25,text:ult.n,color:col,t0:now(),dur:1500/speed});
    switch(ult.t){
      case 'aoe':{const ts=alive(E);if(!headless){const cx=ts.reduce((a,t)=>a+t.x,0)/Math.max(1,ts.length),cy=ts.reduce((a,t)=>a+t.y-unitH(t)*.5,0)/Math.max(1,ts.length);zoomTo(cx,cy,1.1,800);ts.forEach((t,i)=>{ring(t.x,t.y-unitH(t)*.5,col,50);later(()=>elemHit(t,col,u.el,true),i*70/speed)});nova(cx,cy,col,200,800);shake=14*DPR;flash={c:col,t0:now(),dur:300}}await wait(380);ts.forEach(t=>{damage(u,t,calc(u,t,ult.m));applyStatus(t,ult.st,ult.ch||0,u)});await wait(300);break}
      case 'single':{const t=lowest(E);if(!t)break;if(!isSprite)await lunge(u,t);zoomTo(t.x,t.y-unitH(t)*.5,1.16,700);beam(t.x,col,t.y-unitH(t)*.3);elemHit(t,col,u.el,true);nova(t.x,t.y-unitH(t)*.5,'#fff',160,500);await wait(180);damage(u,t,calc(u,t,ult.m,ult.tru));applyStatus(t,ult.st,ult.ch||0,u);shake=18*DPR;if(!headless)flash={c:'#fff',t0:now(),dur:180};await wait(300);break}
      case 'multi':{const n=ult.hits+(ult.extra||0);for(let i=0;i<n;i++){const ts=alive(E);if(!ts.length)break;const t=pick(ts);await proj(u,t,col,'bolt');if(!headless){elemHit(t,col,u.el,false);shake=6*DPR}damage(u,t,calc(u,t,ult.m));applyStatus(t,ult.st,ult.ch||0,u)}await wait(150);break}
      case 'row':{let ts=alive(E).filter(t=>t.row==='b');if(!ts.length)ts=alive(E);ts.forEach(t=>{beam(t.x,col,t.y-unitH(t)*.3);elemHit(t,col,u.el,true)});if(!headless)shake=12*DPR;await wait(300);ts.forEach(t=>{damage(u,t,calc(u,t,ult.m));applyStatus(t,ult.st,ult.ch||0,u)});await wait(250);break}
      case 'heal':{const ts=alive(A);if(!headless){SFX.heal();ts.forEach(t=>{ring(t.x,t.y-unitH(t)*.5,'#5aff8a',45);pillar(t.x,t.y,'#7dffb0',900);sparkle(t.x,t.y-unitH(t)*.5,'#b6ffd0',12,1.3,30);sparkle(t.x,t.y-unitH(t)*.4,'#ff9ad8',5,1.5,26)})}await wait(260);ts.forEach(t=>{heal(t,u.st.atk*ult.m);if(ult.cleanse){t.s.burn=null;t.s.stun=0;t.s.fragile=0;t.s.weak=0}});await wait(250);break}
      case 'shield':{const ts=alive(A);ts.forEach(t=>{const v=Math.round((u.maxhp||u.st.hp)*.22*ult.m);grantShield(t,v);float(t.x,t.y-unitH(t),'Щит +'+fmt(v),'#9fd8ff',.8);ring(t.x,t.y-unitH(t)*.5,'#9fd8ff',40);hexdome(t.x,t.y-unitH(t)*.5,uw(t)*.7,'#9fd8ff');sparkle(t.x,t.y-unitH(t)*.5,'#e0f6ff',6,1,30)});await wait(400);break}
      case 'buff':{alive(A).forEach(t=>{t.s.atkUp=2;if(t!==u)t.energy=Math.min(100,t.energy+Math.round(ult.m*100));float(t.x,t.y-unitH(t),'АТК ▲','#ff9a3a',.8);ring(t.x,t.y-unitH(t)*.5,'#ff9a3a',40);pillar(t.x,t.y,'#ff9a3a',800);sparkle(t.x,t.y-unitH(t)*.5,'#ffd27a',10,1.6,26)});await wait(400);break}
      case 'revive':{const dead=units.filter(t=>t.side===A&&t.dead);if(dead.length){const t=dead[0];t.dead=false;t.hp=Math.round(t.maxhp*ult.m);t.s={};t.guard=null;t.hitT=-Infinity;t.stunUntil=0;float(t.x,t.y-unitH(t),'ВОЗРОЖДЕНИЕ','#ffb020',1.1);ring(t.x,t.y-unitH(t)*.5,'#ffb020',70);burst(t.x,t.y-unitH(t)*.5,'#ffb020',24)}alive(A).forEach(t=>heal(t,u.st.atk*1.3));await wait(400);break}
      case 'strip':{const ts=alive(E);ts.forEach(t=>{t.s.shield=0;t.s.atkUp=0;damage(u,t,calc(u,t,ult.m));if(ult.weak)applyStatus(t,'weak',1,u)});await wait(350);break}
    }
  }
  function companionImpact(motion,target,rate){
    if(headless||fxMode===2)return;
    const at=heroPoint(target);
    fx.push({k:'companionImpact',...at,h:unitH(target),accent:motion.accent,
      color:motion.color,t0:now(),dur:430/rate});
  }
  async function spriteAct(side){
    const sp=sprites[side], enemy=foe(side);
    if(!sp||!alive(side).length||!alive(enemy).length)return;
    const other=sprites[enemy],coreWin=!other||sp.core>=other.core;
    const roster=units.filter(u=>u.side===side);
    const avgAtk=roster.reduce((total,u)=>total+u.st.atk,0)/roster.length;
    const source={side,el:sp.el||'light',st:{atk:avgAtk*(.55+sp.star*.12),crit:.1,def:0},
      dmg:0,s:{},maxhp:avgAtk*8,cls:'mage',companion:true};
    const sk={...sp.d.sk};
    if(coreWin){
      if(['heal','aoe','shield'].includes(sk.t))sk.m*=1.3;
      if(sk.t==='multi')sk.extra=1;
      if(sk.t==='strip')sk.weak=1;
      if(sk.t==='row')sk.ch=(sk.ch||0)+.2;
      if(sk.t==='buff')sk.m+=.2;
    }
    const motion=CompanionMotion.get(sp.d.id);
    const cue={start:now(),rate:speed};
    const hits=sk.t==='multi'?sk.hits+(sk.extra||0):1;
    const repeat=190, flight=128;
    const release=motion.duration*motion.release;
    const extra=(hits-1)*repeat;
    const duration=motion.duration+extra;
    const support=['heal','shield','buff'].includes(sk.t);
    let banner;
    if(!headless){
      sp.cast={...cue,duration,release,extra,repeat};
      sp.aimTarget=support?lowest(side):nearestOpponent(sp);
      banner=document.createElement('div');
      banner.className='sp-cast '+side;
      banner.innerHTML=`<b>${sp.d.name}</b><small>${sp.d.role}${coreWin?' · Ядро ▲':''}</small>`;
      ov.appendChild(banner);
    }
    try{
      if(sk.t==='multi'){
        for(let i=0;i<hits;i++){
          await waitCue(cue,release+i*repeat);
          const candidates=alive(enemy);
          if(!candidates.length)break;
          const target=pick(candidates);
          sp.aimTarget=target;
          if(!headless){
            const angle=battleDirection(sp,target).angle;
            fx.push({k:'proj',x0:sp.x+Math.cos(angle)*sp.height*.18,
              y0:sp.y-sp.height*(.56+CompanionMotion.height(motion,0,motion.release)),
              target,t0:now(),dur:flight/cue.rate,color:motion.color,kind:'rail'});
          }
          await waitCue(cue,release+i*repeat+flight);
          damage(source,target,calc(source,target,sk.m));
          applyStatus(target,sk.st,sk.ch||0,source);
          companionImpact(motion,target,cue.rate);
        }
      }else{
        await waitCue(cue,release);
        let targets=alive(support?side:enemy);
        if(sk.t==='row'&&targets.some(t=>t.row==='b'))targets=targets.filter(t=>t.row==='b');
        if(sk.t==='heal'&&!headless)SFX.heal();
        for(const target of targets){
          if(sk.t==='heal'){
            heal(target,source.st.atk*sk.m);
            if(sk.cleanse)Object.assign(target.s,{burn:null,stun:0,fragile:0,weak:0});
          }else if(sk.t==='shield'){
            const value=Math.round(source.maxhp*.22*sk.m);
            grantShield(target,value);
            float(groundX(target),groundY(target)-unitH(target),'Щит +'+fmt(value),'#9fd8ff',.8);
          }else if(sk.t==='buff'){
            target.s.atkUp=2;
            target.energy=Math.min(100,target.energy+Math.round(sk.m*100));
            float(groundX(target),groundY(target)-unitH(target),'АТК ▲','#ff9a3a',.8);
          }else{
            if(sk.t==='strip'){target.s.shield=0;target.s.atkUp=0}
            damage(source,target,calc(source,target,sk.m));
            applyStatus(target,sk.weak?'weak':sk.st,sk.weak?1:sk.ch||0,source);
          }
          companionImpact(motion,target,cue.rate);
        }
      }
      await waitCue(cue,duration);
    }finally{
      banner?.remove();
      sp.cast=null;sp.aimTarget=null;sp.idleStart=now();
      sp.dmg=(sp.dmg||0)+source.dmg;
    }
  }
  async function clanStrike(u){
    const targets=alive(foe(u.side)).sort((a,b)=>
      (groundX(a)-groundX(u))**2+(groundY(a)-groundY(u))**2-
      ((groundX(b)-groundX(u))**2+(groundY(b)-groundY(u))**2));
    if(!targets.length)return;
    const back=targets.filter(t=>t.row==='b');
    const spec=ClanBosses.profile(u.name);
    const marked=spec?.target?(spec.target==='back'?(back.length?back:targets.slice(-2)):targets).slice(0,spec.count):u.clanBoss==='forge'?targets.slice(0,2):u.clanBoss==='hydra'?targets.slice(0,3):back.length?back:targets.slice(-2);
    const effect=spec?.effect||(u.clanBoss==='forge'?'slash':u.clanBoss==='hydra'?'bolt':'vortex');
    const prep=effect==='bolt'?850:effect==='vortex'?1250:1100;
    aimAt(u,marked[0],prep+520);
    if(!headless){
      u.cast={t0:now(),dur:(prep+490)/speed,big:true};
      tags.push({x:u.x,y:Math.max(H*.25,u.y-unitH(u)*.92),text:u.specialty,color:u.col,t0:now(),dur:prep/speed});
      for(const t of marked)fx.push({k:'bossMark',x:groundX(t),y:groundY(t),r:unitH(t)*.33,color:u.col,t0:now(),dur:prep/speed,type:u.clanBoss});
    }
    await wait(prep);
    for(const t of marked){
      if(t.dead)continue;
      const y=groundY(t)-unitH(t)*.43;
      if(effect==='slash'){nova(t.x,t.y,u.col,70,440);slash(t.x,y,u.col,battleDirection(u,t).angle)}
      else if(effect==='bolt'){bolt(groundX(u),groundY(u)-unitH(u)*.70,t.x,y,u.col,420)}
      else if(effect==='frost'){nova(t.x,t.y,u.col,85,600);applyStatus(t,'stun',.35,u)}
      else if(effect==='fire'){nova(t.x,t.y,u.col,95,550);applyStatus(t,'burn',1,u)}
      else{vortex(t.x,t.y,u.col,560);applyStatus(t,'burn',1,u)}
      damage(u,t,calc(u,t,marked.length>=4?.58:effect==='bolt'?.72:1.03));
    }
    await wait(360);
  }
  const heroPoint=u=>({x:groundX(u),y:groundY(u)-unitH(u)*.51});
  const isClose=u=>u.cls==='war'||u.cls==='tank';

  function heroCue(u,kind,target,motion,hits){
    const start=now(),rate=speed;
    const d=battleDirection(u,target);
    const distance=Math.hypot(d.dx,d.dy)||1;
    const travel=motion.approach&&target!==u?
      Math.max(0,distance-(uw(u)+uw(target))*.46-unitH(u)*motion.step*.78):0;
    const to=floorPoint(u.x+d.dx/distance*travel,u.y+d.dy/distance*travel,u);
    const moved=Math.hypot(to.x-u.x,to.y-u.y);
    const approach=moved>unitH(u)*.12?clamp(moved/unitH(u)*(165+motion.approach*240)/HeroMovement.get(u.hid).gait,150,485):0;
    const retreat=approach?Math.round(approach*1.18):0;
    const release=motion.duration*motion.release;
    const lead=110;
    const hold=hits>1?(hits-1)*(motion.flight+95):0;
    return {u,kind,motion,target,start,rate,to,approach,retreat,lead,release,hold,
      end:lead+approach+motion.duration+hold+retreat};
  }
  const cueTime=cue=>(now()-cue.start)*cue.rate;
  const waitCue=(cue,ms)=>wait(Math.max(0,ms-cueTime(cue))*speed/cue.rate);
  function heroVisual(cue,t){
    const {u,motion,approach,retreat,lead,release,hold}=cue;
    const time=(t-cue.start)*cue.rate-lead;
    const move=Math.hypot(cue.to.x-u.x,cue.to.y-u.y);
    const clip=time-approach;
    if(time<0)return {x:u.x,y:u.y,action:cue.kind,phase:0};
    if((approach&&time<approach)||(retreat&&clip>=motion.duration+hold)){
      const back=time>=approach;
      const p=clamp((back?clip-motion.duration-hold:time)/(back?retreat:approach),0,1);
      const distance=HeroMovement.ease(p),travel=back?1-distance:distance;
      const action=back?'walk':'run';
      return {x:u.x+(cue.to.x-u.x)*travel,y:u.y+(cue.to.y-u.y)*travel,action,back,
        phase:0,clock:CombatAnimation.strideTime(move*distance,unitH(u),action),blend:HeroMovement.gaitBlend(p)};
    }
    let phase=clip/motion.duration;
    if(clip>release&&hold){
      const extra=clip-release;
      phase=extra<hold?motion.release+.095*Math.sin(Math.PI*(extra%(motion.flight+95))/(motion.flight+95))**2
        :(clip-hold)/motion.duration;
    }
    return {x:approach?cue.to.x:u.x,y:approach?cue.to.y:u.y,action:cue.kind,phase:clamp(phase,0,1)};
  }

  function cueAccent(cue,target,phase,ms,motif=cue.motion.motif){
    if(headless||fxMode===2)return;
    const {u,motion,rate}=cue;
    const p=heroPoint(target);
    const direction=battleDirection(u,target);
    fx.push({k:'heroAccent',x:p.x,y:p.y,h:unitH(target),angle:direction.angle,motif,
      owner:phase==='charge'?u:null,target,phase,color:motion.color,t0:now(),dur:ms/rate});
  }
  function launchHero(cue,target,release){
    if(headless||!cue.motion.flight)return;
    const {u,motion,rate}=cue;
    const a=heroPoint(u),b=heroPoint(target);
    const direction=battleDirection(u,target);
    const h=unitH(u),style=motion.motif;
    const kind=['rail','railfan'].includes(style)?'rail':['spark','star','orb','ember','fire','feather','note','beat','thorn'].includes(style)?'orb':'bolt';
    const arc=['feather','fire','ember'].includes(style)?.26:kind==='orb'?.12:0;
    fx.push({k:'proj',x0:a.x+Math.cos(direction.angle)*h*motion.originX,
      y0:a.y+h*motion.originY+Math.sin(direction.angle)*h*.09,
      x1:b.x,y1:b.y,target,t0:cue.start+release/rate,dur:motion.flight/rate,color:motion.color,kind,arc:arc*h});
  }

  const sisterFlight=180;
  // Offset of the head from the top of the 150 px neutral silhouette.
  const headOffsets={
    astra:13,bastion:3,chrono:26,cipher:8,glitch:15,grom:8,kairos:7,
    lunelle:6,lyra:10,mila:9,murr:13,nyx:10,phoenix:9,pixel:6,
    pyro:14,rain:4,raven:13,scrap:6,silas:3,sol:9,tesla:8,
    veira:4,volta:13,zhar:3,'sister-aurielle':5,'sister-vespera':5
  };
  const battleArtHeight=(id,h)=>h*.89*150/(150-(headOffsets[id]??0));
  function sisterPosition(u,x,y,h,t){
    const side=u.x>W*.51?-1:1;
    return {x:clamp(x+side*h*.72,h*.34,W-h*.34),y:y-h*(.27+.053*Math.sin(t/260))};
  }

  function sisterBolt(cue,target,release){
    if(headless)return;
    const {u,rate}=cue,p=heroPoint(target),h=unitH(u),t=now();
    const origin=sisterPosition(u,groundX(u),groundY(u),h,t);
    fx.push({k:'proj',x0:origin.x,y0:origin.y-h*.52,x1:p.x,y1:p.y,target,
      t0:cue.start+release/rate,dur:sisterFlight/rate,color:'#fff0ac',kind:'orb',arc:h*.22});
  }

  function skillRow(u){
    const foes=alive(foe(u.side)),rear=foes.filter(t=>t.row==='b');
    return rear.length?rear:foes;
  }

  function sisterShield(u){
    for(const ally of alive(u.side)){
      const amount=Math.round(u.maxhp*u.ult.shieldRatio);
      grantShield(ally,amount);
      float(ally.x,ally.y-unitH(ally),'Щит +'+fmt(amount),'#d4efff',.8);
      ring(ally.x,ally.y-unitH(ally)*.48,'#d4efff',25);
    }
  }

  function heroSkillImpact(cue,target){
    const {u}=cue,skill=u.ult,A=u.side,E=foe(A);
    const hit=t=>{
      cueAccent(cue,t,'impact',390,u.hid==='aurielle'?'blade':cue.motion.motif);
      damage(u,t,calc(u,t,skill.m*(u.hid==='aurielle'?.70:1),skill.tru));
      applyStatus(t,skill.st,skill.ch||0,u);
    };
    if(skill.t==='single'||skill.t==='multi'){hit(target);return}
    if(skill.t==='aoe'||skill.t==='row'){
      for(const t of skill.t==='row'?skillRow(u):alive(E)){
        if(u.dead)break;
        hit(t);
      }
      return;
    }
    if(skill.t==='revive'&&target.dead){
      target.dead=false;target.hp=Math.round(target.maxhp*skill.m);target.s={};
      target.guard=null;target.hitT=-Infinity;target.stunUntil=0;
      float(target.x,target.y-unitH(target)*1.2,'ВОЗРОЖДЕНИЕ','#ffdb8f',1.1);
      cueAccent(cue,target,'impact',580);
    }
    if(!headless&&(skill.t==='heal'||skill.t==='revive'))SFX.heal();
    for(const t of alive(A)){
      if(skill.t==='heal'||skill.t==='revive'){
        const injured=t.hp<t.maxhp;
        heal(t,u.st.atk*(skill.t==='revive'?1.3:skill.m));
        if(injured)cueAccent(cue,t,'impact',480);
      }else if(skill.t==='shield'){
        const amount=Math.round(u.maxhp*.22*skill.m);
        grantShield(t,amount);
        float(t.x,t.y-unitH(t),'Щит +'+fmt(amount),'#9fd8ff',.8);
        cueAccent(cue,t,'impact',470);
      }else if(skill.t==='buff'){
        t.s.atkUp=2;
        if(t!==u)t.energy=Math.min(100,t.energy+Math.round(skill.m*100));
        float(t.x,t.y-unitH(t),'АТК ▲','#ffad73',.8);
        cueAccent(cue,t,'impact',445);
      }
    }
  }

  async function performHero(u,kind){
    const skill=kind==='ult'?u.ult:null;
    const foes=alive(foe(u.side)),friends=alive(u.side);
    if(!foes.length)return;
    let target;
    switch(skill?.t){
      case 'revive':target=units.find(t=>t.side===u.side&&t.dead)||lowest(u.side);break;
      case 'heal':target=lowest(u.side);break;
      case 'shield':
      case 'buff':target=friends.find(t=>t!==u)||u;break;
      case 'row':target=foes.find(t=>t.row==='b')||nearestOpponent(u);break;
      case 'single':target=lowest(foe(u.side));break;
      case 'aoe':target=nearestOpponent(u);break;
      case 'multi':target=pick(foes);break;
      default:target=isClose(u)?frontTarget(foe(u.side)):pick(foes);
    }
    const hits=skill?.t==='multi'?skill.hits:1;
    const paired=u.hid==='aurielle';
    const motion=HeroMovement.get(u.hid)[kind];
    if(!headless){
      const direction=battleDirection(u,target);
      const view=CombatAnimation.facing(u.hid,direction.dx,direction.dy,u.facing).view;
      await Promise.race([preloadFighter(u.hid,view,paired?['actions','rest']:['actions']),wait(230*speed)]);
    }
    const cue=heroCue(u,kind,target,motion,hits);
    const release=cue.lead+cue.approach+cue.release;
    u.performance=cue;
    aimAt(u,target,cue.end+180,cue.approach?['actions','motion']:['actions']);
    if(skill){
      S.stats.ults++;
      if(!headless){
        SFX.ult();
        tags.push({x:u.x,y:u.y-unitH(u)*1.21,text:skill.n,color:motion.color,t0:now(),dur:(release+270)/cue.rate,owner:u});
      }
      cueAccent(cue,u,'charge',release);
    }
    try{
      for(let i=0;i<hits;i++){
        if(i){
          const remaining=alive(foe(u.side));
          if(!remaining.length)break;
          target=pick(remaining);cue.target=target;
          aimAt(u,target,cue.end-cueTime(cue)+100);
        }
        const shot=release+i*(motion.flight+95);
        await waitCue(cue,shot);
        if(u.dead)break;
        const magicTargets=paired?(skill?skillRow(u):[target]):[];
        if(paired)magicTargets.forEach(t=>sisterBolt(cue,t,shot));
        else launchHero(cue,target,shot);
        await waitCue(cue,shot+motion.flight);
        if(u.dead)break;
        if(skill)heroSkillImpact(cue,target);
        else{
          const enemySide=foe(u.side),melee=isClose(u);
          const mult=melee?(u.cls==='tank'?.85:1.05):u.cls==='arch'?1.05:u.cls==='mage'?1:.6;
          cueAccent(cue,target,'impact',motifDuration(motion.motif),paired?'blade':motion.motif);
          damage(u,target,calc(u,target,mult*(paired?.70:1)));
          if(u.dead)break;
          if(u.cls==='tank')grantShield(u,Math.round(u.maxhp*.05));
          if(u.cls==='mage'){
            const others=alive(enemySide).filter(t=>t!==target);
            if(others.length){
              const splash=pick(others);damage(u,splash,calc(u,splash,.35));
              cueAccent(cue,splash,'impact',220);
            }
          }
          if(u.cls==='sup'){
            const ally=lowest(u.side);
            if(ally&&ally.hp<ally.maxhp){
              heal(ally,u.st.atk*.9);
              cueAccent(cue,ally,'impact',310,'repair');if(!headless)SFX.heal();
            }
          }
          u.energy=Math.min(100,u.energy+(u.cls==='sup'?38:32));
        }
        if(paired){
          await waitCue(cue,shot+sisterFlight);
          if(u.dead)break;
          for(const t of magicTargets){
            if(t.dead)continue;
            damage(u,t,calc(u,t,(skill?skill.m:1.05)*.30,false,'mag'));
            cueAccent(cue,t,'impact',260,'spark');
          }
          if(skill)sisterShield(u);
        }
      }
      if(!u.dead)await waitCue(cue,cue.end);
    }finally{
      if(u.performance===cue)u.performance=null;
      if(u.aim?.unit===target)u.aim=null;
    }
  }
  const motifDuration=motif=>['blade','slice','shadow','fist'].includes(motif)?265:360;

  async function turn(u){
    speed=requestedSpeed;
    if(u.dead)return;
    if(u.s.burn&&u.s.burn.t>0){damage({side:foe(u.side),el:'fire',dmg:0,st:{atk:0}},u,{v:u.s.burn.v,crit:false,adv:0},'#ff8a3d');u.s.burn.t--;if(u.dead)return}
    if(u.s.stun>0){u.s.stun--;u.stunUntil=now()+400/speed;float(u.x,u.y-unitH(u)*1.2,'Zzz','#ffd84a',.8);await wait(250);return}
    u.active=true;
    if(u.clanBoss)await clanStrike(u);
    else if(u.hid){const kind=u.energy>=100?'ult':'attack';if(kind==='ult')u.energy=0;await performHero(u,kind)}
    else if(u.energy>=100){u.energy=0;await ultimate(u)}else await basic(u);
    u.active=false;await wait(120);
  }
  function endRound(){units.forEach(u=>{['fragile','atkUp','weak'].forEach(k=>{if(u.s[k]>0)u.s[k]--})})}

  // ---------- draw ----------
  function draw(){
    if(!running)return;
    battleRAF=requestAnimationFrame(draw);
    const t=now();
    if(document.hidden||headless){lastDraw=t;return}
    const dt=lastDraw?t-lastDraw:16.7;
    lastDraw=t;
    if(dt>28&&dt<180)slowFrames=Math.min(90,slowFrames+2);
    else slowFrames=Math.max(0,slowFrames-1);
    if(slowFrames>24)lightUntil=t+6000;
    const light=settingsMotionOff()||fxMode>0||t<lightUntil;
    updatePositions(t);
    g.setTransform(1,0,0,1,0,0);
    g.clearRect(0,0,W,H);
    if(shake>.5)shake*=.86;
    if(cam&&t-cam.t0>=cam.dur)cam=null;
    if(dimT>t&&!light){
      g.fillStyle='rgba(8,3,22,'+(.34*Math.min(1,(dimT-t)/(300/speed)))+')';
      g.fillRect(0,0,W,H);
    }
    if(cam&&!light){
      const weight=Math.sin((t-cam.t0)/cam.dur*Math.PI);
      const r=Math.min(W*.52,130*DPR);
      g.globalAlpha=weight*.18;
      g.drawImage(PERF.glow('#b58aff'),cam.x-r,cam.y-r,r*2,r*2);
      g.globalAlpha=1;
    }
    if(!light){
      if(bgCanvas.amb)LOC.ambient(bgCanvas.amb,locSt,W,H,t,g);
      else SCENE.drawAmbient(g,SCENE.ambient(amb,W,H,[bgCanvas.pal.n1,bgCanvas.pal.n2],17),W,H,t);
    }
    for(const sp of Object.values(sprites)){
      if(!sp)continue;
      const motion=CompanionMotion.get(sp.d.id);
      const sw=sp.height,cast=sp.cast;
      const age=t-(sp.idleStart??0);
      const clock=cast?Math.max(0,(t-cast.start)*cast.rate):0;
      let phase=null;
      if(cast){
        const repeat=clock-cast.release;
        const hold=repeat>0&&repeat<cast.extra;
        phase=hold?motion.release+.10*Math.sin((repeat%cast.repeat)/cast.repeat*Math.PI)**2
          :clamp((clock-(repeat>0?cast.extra:0))/motion.duration,0,1);
      }
      const height=CompanionMotion.height(motion,age,phase);
      const {dx}=battleDirection(sp,sp.aimTarget||nearestOpponent(sp));
      g.save();g.translate(sp.x,sp.y);
      g.globalAlpha=.37-height*.75;g.fillStyle='#08031a';
      g.beginPath();g.ellipse(0,0,sw*(.32-height*.36),sw*(.073-height*.12),0,0,7);g.fill();
      g.globalAlpha=1;g.translate(0,-height*sw);
      if(dx<0)g.scale(-1,1);
      if(!CombatAnimation.draw(g,'companion-'+sp.d.id,'front',cast?'ult':'idle',age,phase??0,sw)){
        const img=ART.get('s:'+sp.d.id,()=>ART.sprite(sp.d));
        if(img.width>1)g.drawImage(img,-sw/2,-sw,sw,sw);
      }
      g.restore();
    }
    // units
    units.slice().sort((a,b)=>a.renderY-b.renderY).forEach(u=>{
      const w=uw(u),h=unitH(u),X=u.renderX,Y=u.renderY;
      let alpha=1;
      if(t<u.appear)return;
      if(t-u.appear<260)alpha=(t-u.appear)/260;
      if(u.dead){
        const fade=(t-(u.deadT||0))/(650/speed);
        if(fade>=1)return;
        alpha*=1-fade;
      }
      const ec=ELEM[u.el].c;
      g.globalAlpha=alpha*.36;
      g.fillStyle='#0e0920';
      g.beginPath();g.ellipse(X,Y+2*DPR,w*.30,w*.063,0,0,7);g.fill();
      if(!u.performance&&(u.active||u.energy>=100)&&fxMode!==2){
        g.globalAlpha=alpha*.31;
        g.drawImage(PERF.glow(ec),X-w*.55,Y-w*.16,w*1.1,w*.32);
      }
      if(u.cast&&t-u.cast.t0>=u.cast.dur)u.cast=null;
      let action='idle',progress=0;
      if(u.dead){action='die';progress=(t-u.deadT)/(650/speed)}
      else if(won&&u.side==='a'){action='victory'}
      else if(u.visual){action=u.visual.action;progress=u.visual.phase}
      else if(u.anim&&u.runP){action=u.returning?'walk':'run'}
      else if(u.cast?.big){action='ult';progress=(t-u.cast.t0)/u.cast.dur}
      else if(u.anim){action='attack';progress=u.atkP||0}
      else if(u.cast){action='attack';progress=(t-u.cast.t0)/u.cast.dur}
      else if(t-u.hitT<400/speed){action='hit';progress=(t-u.hitT)/(400/speed)}
      else if(u.guard&&t-u.guard.t0<u.guard.dur){action='block';progress=(t-u.guard.t0)/u.guard.dur}
      else if(u.s.stun>0||t<u.stunUntil){action='stun'}
      const time=action==='run'||action==='walk'?(u.visual?.clock??u.stepClock):t+(action==='idle'?u.idx*386:0);
      const direction=battleDirection(u);
      g.globalAlpha=alpha;
      g.save();
      g.translate(X,Y);

      if(u.hid){
        const returning=u.visual?.back||(u.anim&&u.runP&&u.returning);
        const stop=u.visual?u.performance?.to:u.anim&&{x:u.anim.tx,y:u.anim.ty};
        const dx=returning&&stop?u.x-stop.x:direction.dx;
        const dy=returning&&stop?u.y-stop.y:direction.dy;
        const facing=CombatAnimation.facing(u.hid,dx,dy,u.facing);
        facing.blend=u.visual?.blend;
        u.facing=facing;
        const id=facing.view.startsWith('back')?u.hid+'_b':u.hid;
        if(u.hid==='aurielle'){
          const airborne=sisterPosition(u,X,Y,h,t);
          const delta=airborne.x-X;
          g.save();g.translate(delta,0);
          g.globalAlpha=alpha*.20;g.fillStyle='#0e0920';
          g.beginPath();g.ellipse(0,2*DPR,w*.22,w*.047,0,0,7);g.fill();
          g.translate(0,airborne.y-Y);
          g.globalAlpha=alpha;
          if(facing.flip)g.scale(-1,1);
          const casting=action==='attack'||action==='ult';
          CombatAnimation.draw(g,'sister-aurielle',facing.view,casting?action:'idle',time+390,progress,battleArtHeight('sister-aurielle',h));
          g.restore();
          g.save();
          if(facing.flip)g.scale(-1,1);
          CombatAnimation.draw(g,'sister-vespera',facing.view,action,time,progress,battleArtHeight('sister-vespera',h),undefined,facing.blend);
          g.restore();
        }else{
          const artHeight=battleArtHeight(u.hid,h);
          if(!RIG.draw(g,id,action,time,progress,0,0,artHeight,facing.flip,facing)){
            if(facing.flip)g.scale(-1,1);
            if(u.art.width>1){
              const width=artHeight*u.art.width/u.art.height;
              g.drawImage(u.art,-width/2,-artHeight,width,artHeight);
            }
          }
        }
      }else if(u.clanBoss){
        g.scale(direction.dx>0?-1:1,1);
        if(u.art.naturalWidth){
          const width=h*u.art.naturalWidth/u.art.naturalHeight;
          const p=Math.max(0,Math.min(1,progress||0)),cast=Boolean(u.cast),reduced=settingsMotionOff();
          const phase=t/760,wind=cast?Math.sin(Math.PI*Math.min(1,p/.62)):0,impact=cast?Math.exp(-Math.pow((p-.72)*9,2)):0;
          const flying=u.clanBoss==='hydra',heavy=u.clanBoss==='forge';
          const sway=reduced?0:Math.sin(phase)*h*.012;
          const lift=reduced?0:flying?(Math.sin(phase)*.025+.035+wind*.06)*h:wind*h*.018;
          const lunge=reduced?0:(impact*.12-wind*.035)*h;
          const stretch=reduced?0:Math.sin(phase)*.012+wind*.025-impact*.035;
          g.translate(sway-lunge,-lift);
          g.rotate(reduced?0:(heavy?-.075: flying?-.045:.025)*wind+impact*.065);
          g.scale(1-stretch*.6,1+stretch);
          g.drawImage(u.art,-width/2,-h,width,h);
        }
      }else{
        g.scale(direction.dx<0?-1:1,1);
        g.scale(1-.095*Math.abs(Math.cos(direction.angle)),1);
        if(!CombatAnimation.draw(g,'mob-'+u.mon,'front',action,time,progress,h,u.col)){
          if(u.art.width>1)g.drawImage(u.art,-w/2,-h,w,h);
        }
      }
      g.restore();
      g.save();g.translate(X,Y);
      if(fxMode!==2&&(!u.hid||!u.performance||action==='block'||action==='stun'))CombatAnimation.effect(g,action,time,progress,h*1.19,ec,direction.angle,u.cls);
      g.restore();g.globalAlpha=1;
      if(!u.dead&&u.s.shield>0){
        g.save();
        g.globalAlpha=alpha*.76;
        g.drawImage(PERF.glow('#65b9ff'),X-w*.57,Y-w*.16,w*1.14,w*.32);
        g.strokeStyle='#a9dcff';g.lineWidth=1.2*DPR;
        g.beginPath();g.ellipse(X,Y,w*.41,w*.104,0,t/650,t/650+4.9);g.stroke();
        g.restore();
      }
      if(!u.dead&&alpha>0){
        const bw=w*.62,bx=X-bw/2,by=Y-h*1.06-4*DPR,bh=6*DPR;
        g.fillStyle='rgba(8,4,20,.8)';g.beginPath();g.roundRect(bx-1.5*DPR,by-1.5*DPR,bw+3*DPR,bh+6*DPR,4*DPR);g.fill();
        const hp=Math.max(0,u.hp/u.maxhp);
        g.fillStyle=u.side==='a'?'#5fe79b':'#ff6e85';
        g.beginPath();g.roundRect(bx,by,bw*hp,bh,3*DPR);g.fill();
        if(u.s.shield>0){g.fillStyle='rgba(190,230,255,.85)';g.fillRect(bx,by,Math.min(bw,bw*u.s.shield/u.maxhp),2*DPR)}
        g.fillStyle=u.energy>=100?'#fff27a':'#ffb020';g.fillRect(bx,by+bh+1.2*DPR,bw*u.energy/100,2*DPR);
        g.fillStyle=ec;g.shadowColor=ec;g.shadowBlur=6*DPR;g.beginPath();g.arc(bx-7*DPR,by+bh/2+1*DPR,7*DPR,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='#fff';g.lineWidth=1.2*DPR;g.stroke();if(u.lvl){g.fillStyle='#fff';g.font=`900 ${6.5*DPR}px Manrope,system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText(u.lvl>999?'∞':u.lvl,bx-7*DPR,by+bh/2+1.3*DPR);g.textBaseline='alphabetic'}
        const ics=[];if(u.s.stun>0)ics.push('stun');if(u.s.burn&&u.s.burn.t>0)ics.push('burn');if(u.s.fragile>0)ics.push('fragile');if(u.s.atkUp>0)ics.push('up');if(u.s.weak>0)ics.push('down');if(u.s.shield>0)ics.push('shield');
        ics.forEach((k,i)=>STICON(g,k,X+(i-(ics.length-1)/2)*15*DPR,by-9*DPR,6.5*DPR,t))
      }
    });
    // fx
    g.save();g.globalCompositeOperation='lighter';
    const effectsLimit=light?20:44;
    if(fx.length>effectsLimit)fx.splice(0,fx.length-effectsLimit);
    fx=fx.filter(f=>{const p=(t-f.t0)/f.dur;if(p>=1||f.owner?.dead)return false;
      if(fxMode===2&&f.k!=='proj'&&f.k!=='bossMark')return true;
      if(f.k==='heroAccent')HeroEffects.draw(g,f,p,DPR);
      if(f.k==='companionImpact')CompanionMotion.effect(g,f,p,light?1:fxMode);
      if(f.k==='proj'){
        const orb=f.kind==='orb',rail=f.kind==='rail',arc=f.arc??(orb?23*DPR:0);
        const tail=Math.max(0,p-(rail?.5:.25));
        const end=f.target?heroPoint(f.target):{x:f.x1,y:f.y1};
        const x=f.x0+(end.x-f.x0)*p,y=f.y0+(end.y-f.y0)*p-Math.sin(p*Math.PI)*arc;
        const px=f.x0+(end.x-f.x0)*tail,py=f.y0+(end.y-f.y0)*tail-Math.sin(tail*Math.PI)*arc;
        const tr=g.createLinearGradient(px,py,x,y);tr.addColorStop(0,'transparent');tr.addColorStop(1,f.color);
        g.lineCap='round';g.strokeStyle=tr;g.lineWidth=(orb?9:rail?7:5)*DPR;
        g.beginPath();g.moveTo(px,py);g.lineTo(x,y);g.stroke();
        if(rail){g.strokeStyle='#e0fbff';g.lineWidth=1.7*DPR;g.stroke()}
        const pr=(orb?20:rail?16:13)*DPR;if(fxMode===2){g.fillStyle=f.color;g.beginPath();g.arc(x,y,2*DPR,0,Math.PI*2);g.fill()}
        else g.drawImage(PERF.glow(f.color),x-pr,y-pr,pr*2,pr*2);
      }
      if(f.k==='bossMark'){
        g.save();g.translate(f.x,f.y);
        g.strokeStyle=f.color;g.fillStyle=f.color;g.lineWidth=2*DPR;
        g.globalAlpha=.25+p*.64;g.beginPath();
        const edges=f.type==='forge'?4:f.type==='hydra'?6:3;
        for(let i=0;i<=edges;i++){
          const a=i*Math.PI*2/edges+(f.type==='forge'?Math.PI/4:Math.PI/2);
          const x=Math.cos(a)*f.r,y=Math.sin(a)*f.r*.47;
          if(i===0)g.moveTo(x,y);else g.lineTo(x,y);
        }
        g.closePath();g.stroke();g.globalAlpha=.12+p*.15;g.fill();
        g.globalAlpha=.72;g.beginPath();g.ellipse(0,0,f.r*.72,f.r*.34,0,-Math.PI/2,-Math.PI/2+Math.PI*2*p);g.stroke();
        g.restore();
      }
      if(f.k==='ring'){g.globalAlpha=1-p;g.strokeStyle=f.color;g.lineWidth=6*DPR*(1-p)+1;g.shadowColor=f.color;g.shadowBlur=16*DPR;g.beginPath();g.ellipse(f.x,f.y,f.r*p+5,f.r*p*.55+3,0,0,7);g.stroke();g.shadowBlur=0;g.globalAlpha=1}
      if(f.k==='beam'){const L=170*DPR,top=f.y-L;const bw=(22*(1-p)+4)*DPR;g.globalAlpha=(1-p)*.8;const vg=g.createLinearGradient(0,top,0,f.y);vg.addColorStop(0,'transparent');vg.addColorStop(.5,f.color);vg.addColorStop(1,'#fff');g.fillStyle=vg;g.beginPath();g.moveTo(f.x-bw*.3,top);g.lineTo(f.x+bw*.3,top);g.lineTo(f.x+bw,f.y);g.lineTo(f.x-bw,f.y);g.fill();g.globalAlpha=1}
      if(f.k==='nova'){const e=1-Math.pow(1-p,3);const R=f.r*e;g.save();g.translate(f.x,f.y);g.rotate(f.a0+p*.6);g.globalAlpha=(1-p);g.fillStyle=f.color;g.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6,L=R*(i%2?1.25:.85),a1=a-.07,a2=a+.07;g.moveTo(Math.cos(a1)*R*.15,Math.sin(a1)*R*.15);g.lineTo(Math.cos(a)*L,Math.sin(a)*L);g.lineTo(Math.cos(a2)*R*.15,Math.sin(a2)*R*.15)}g.fill();
        g.globalAlpha=(1-p)*.95;g.drawImage(PERF.glow(f.color),-R*.65,-R*.65,R*1.3,R*1.3);g.restore()}
      if(f.k==='pillar'){const a=(p<.15?p/.15:(1-p)/.85)*.75;const bw=(30*(1-p*.5))*DPR;const L=190*DPR*(.6+.4*Math.min(1,p*4));const top=f.y-L;g.globalAlpha=a;const gr=g.createLinearGradient(0,top,0,f.y);gr.addColorStop(0,'transparent');gr.addColorStop(.6,f.color);gr.addColorStop(1,'rgba(255,255,255,.9)');g.fillStyle=gr;g.beginPath();g.ellipse(f.x,f.y-L*.5,bw,L*.5,0,0,7);g.fill();
        for(let i=0;i<5;i++){const yy=f.y-((p*1.6+i/5)%1)*L;g.fillStyle='#fff';g.globalAlpha=a*.8;g.beginPath();g.arc(f.x+Math.sin(i*2.3+p*9)*bw*.6,yy,1.6*DPR,0,7);g.fill()}g.globalAlpha=a;
        const eg=g.createRadialGradient(f.x,f.y,0,f.x,f.y,bw*2.2);eg.addColorStop(0,'#fff');eg.addColorStop(.3,f.color);eg.addColorStop(1,'transparent');g.fillStyle=eg;g.beginPath();g.ellipse(f.x,f.y,bw*2.2,bw*.7,0,0,7);g.fill();g.globalAlpha=1}
      if(f.k==='bolt'){if(t>f.nx){f.cur=f.mk();f.nx=t+55}const fl=.65+.35*Math.random();const path=(pts)=>{g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]))};g.lineJoin='round';g.lineCap='round';
        const a=(p<.1?p/.1:1-p)*fl;g.globalAlpha=a*.35;g.strokeStyle=f.color;g.lineWidth=14*DPR;path(f.cur.m);g.stroke();
        g.globalAlpha=a;g.lineWidth=4*DPR;g.stroke();g.strokeStyle='#fff';g.lineWidth=1.6*DPR;g.stroke();
        f.cur.br.forEach(b=>{g.globalAlpha=a*.7;g.strokeStyle=f.color;g.lineWidth=2.4*DPR;path(b);g.stroke();g.strokeStyle='#fff';g.lineWidth=.9*DPR;g.stroke()});
        const e=f.cur.m[f.cur.m.length-1];const hg=g.createRadialGradient(e[0],e[1],0,e[0],e[1],34*DPR);hg.addColorStop(0,'rgba(255,255,255,'+a+')');hg.addColorStop(.4,f.color);hg.addColorStop(1,'transparent');g.globalAlpha=a;g.fillStyle=hg;g.beginPath();g.ellipse(e[0],e[1],34*DPR,18*DPR,0,0,7);g.fill();g.globalAlpha=1}
      if(f.k==='meteor'){const q=Math.min(1,p/.6);const sx0=f.x+W*.35*f.dx,sy0=-60*DPR;const x=sx0+(f.x-sx0)*q,y=sy0+(f.y-sy0)*q;if(p<.62){const tg=g.createLinearGradient(sx0+(f.x-sx0)*Math.max(0,q-.35),sy0+(f.y-sy0)*Math.max(0,q-.35),x,y);tg.addColorStop(0,'transparent');tg.addColorStop(.7,f.color);tg.addColorStop(1,'#fff');g.strokeStyle=tg;g.lineCap='round';g.lineWidth=16*DPR;g.beginPath();g.moveTo(sx0+(f.x-sx0)*Math.max(0,q-.35),sy0+(f.y-sy0)*Math.max(0,q-.35));g.lineTo(x,y);g.stroke();
          const hg=g.createRadialGradient(x,y,0,x,y,26*DPR);hg.addColorStop(0,'#fff');hg.addColorStop(.4,'#ffcf6a');hg.addColorStop(1,'transparent');g.fillStyle=hg;g.beginPath();g.arc(x,y,26*DPR,0,7);g.fill()}
        else{const e=(p-.6)/.4;const R=(40+90*e)*DPR;g.globalAlpha=1-e;const xg=g.createRadialGradient(f.x,f.y,0,f.x,f.y,R);xg.addColorStop(0,'#fff');xg.addColorStop(.35,'#ffcf6a');xg.addColorStop(.7,f.color);xg.addColorStop(1,'transparent');g.fillStyle=xg;g.beginPath();g.arc(f.x,f.y,R,0,7);g.fill();g.globalAlpha=1}}
      if(f.k==='vortex'){g.save();g.translate(f.x,f.y);g.scale(1,.62);g.globalAlpha=p<.2?p/.2:(1-p)/.8;for(let i=0;i<4;i++){g.rotate(Math.PI/2+p*5);g.strokeStyle=i%2?'#ff5ad8':f.color;g.shadowColor=f.color;g.shadowBlur=18*DPR;g.lineWidth=(6-i)*DPR;g.beginPath();for(let a=0;a<5.5;a+=.15){const r=(10+a*14)*DPR*(1.2-p*.5);g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}
        const vg=g.createRadialGradient(0,0,0,0,0,40*DPR);vg.addColorStop(0,'rgba(20,0,40,.9)');vg.addColorStop(.6,'rgba(120,40,220,.5)');vg.addColorStop(1,'transparent');g.globalCompositeOperation='source-over';g.fillStyle=vg;g.beginPath();g.arc(0,0,40*DPR,0,7);g.fill();g.restore();g.globalCompositeOperation='lighter'}
      if(f.k==='hex'){const a=p<.15?p/.15:(1-p)/.85;g.save();g.translate(f.x,f.y);g.globalAlpha=a*.9;g.strokeStyle=f.color;g.shadowColor=f.color;g.shadowBlur=12*DPR;g.lineWidth=1.6*DPR;const s0=f.r*.32;for(let yy=-2;yy<=2;yy++)for(let xx=-2;xx<=2;xx++){const cx=(xx+(yy&1)*.5)*s0*1.75,cy=yy*s0*1.5;if(cx*cx+cy*cy>f.r*f.r)continue;g.beginPath();for(let k=0;k<6;k++){const an=k*Math.PI/3+Math.PI/6;g.lineTo(cx+Math.cos(an)*s0*.9,cy+Math.sin(an)*s0*.9)}g.closePath();g.stroke()}
        const dg=g.createRadialGradient(0,0,f.r*.3,0,0,f.r*1.05);dg.addColorStop(0,'transparent');dg.addColorStop(1,'rgba(150,220,255,.35)');g.fillStyle=dg;g.beginPath();g.arc(0,0,f.r*1.05,0,7);g.fill();g.restore()}
      if(f.k==='slash'){const r=46*DPR;g.save();g.translate(f.x,f.y);g.rotate(f.rot);g.globalAlpha=1-p;g.strokeStyle='#fff';g.shadowColor=f.color;g.shadowBlur=20*DPR;g.lineWidth=(10*(1-p)+2)*DPR;g.lineCap='round';g.beginPath();g.arc(0,0,r,-2.4+p*1.2,-.6+p*1.8);g.stroke();g.strokeStyle=f.color;g.lineWidth=(18*(1-p)+3)*DPR;g.globalAlpha=(1-p)*.6;g.beginPath();g.arc(0,0,r,-2.4+p*1.2,-.6+p*1.8);g.stroke();g.restore()}
      return true});
    const particleLimit=light?54:130;
    if(parts.length>particleLimit)parts.splice(0,parts.length-particleLimit);
    parts=parts.filter(q=>{const p=(t-q.t0)/q.life;if(p>=1)return false;if(fxMode===2)return true;if(q.st){q.x+=q.vx;q.y+=q.vy;q.vy+=(q.g||0)*DPR;q.vx*=.98;g.globalAlpha=p<.15?p/.15:1-p;const r=q.sz*(1-p*.4)*1.6;const sp=PERF.star(q.color);g.save();g.translate(q.x,q.y);g.rotate(q.rot+p*2);g.drawImage(sp,-r,-r,r*2,r*2);g.restore();return true}q.x+=q.vx;q.y+=q.vy;q.vy+=.12*DPR;q.vx*=.97;g.globalAlpha=1-p;const r=q.sz*(1-p*.5)*2;g.drawImage(PERF.glow(q.color),q.x-r,q.y-r,r*2,r*2);return true});
    g.restore();g.globalAlpha=1;
    tags=tags.filter(f=>{const p=(t-f.t0)/f.dur;if(p>=1||f.owner?.dead)return false;const y=f.y-p*14*DPR;g.globalAlpha=p<.1?p/.1:p>.8?(1-p)/.2:1;g.font=`800 ${11*DPR}px Manrope,system-ui`;const tw=g.measureText(f.text).width+16*DPR,th=18*DPR;
      g.fillStyle='rgba(20,12,30,.82)';g.beginPath();g.roundRect(f.x-tw/2,y-th,tw,th,4*DPR);g.fill();g.strokeStyle=f.color;g.lineWidth=1.2*DPR;g.stroke();g.fillStyle='#fff6d0';g.textAlign='center';g.fillText(f.text,f.x,y-5*DPR);return true});g.globalAlpha=1;
    if(totEl&&!headless){const v=fmt(totalDmg);if(totEl.textContent!==v)totEl.textContent=v}
    floats=floats.filter(f=>{const p=(t-f.t0)/f.dur;if(p>=1)return false;const y=f.y-p*46*DPR;const pop=p<.12?1+(.12-p)*5:1;const sz=(17*f.size*pop)*DPR;
      g.font=`italic 900 ${sz}px Unbounded, system-ui`;g.textAlign='center';g.globalAlpha=p>.7?(1-p)/.3:1;g.lineJoin='round';g.lineWidth=5*DPR;g.strokeStyle='rgba(10,4,24,.95)';g.strokeText(f.text,f.x,y);
      const tg=g.createLinearGradient(0,y-sz,0,y);tg.addColorStop(0,'#fff');tg.addColorStop(1,f.color);g.fillStyle=tg;g.fillText(f.text,f.x,y);return true});g.globalAlpha=1;
    if(flash){const p=(t-flash.t0)/flash.dur;if(p>=1)flash=null;else{g.fillStyle=flash.c;g.globalAlpha=(1-p)*.3;g.fillRect(-20,-20,W+40,H+40);g.globalAlpha=1}}
  }
  function resize(){const r=ov.getBoundingClientRect();
    const oldW=W,oldH=H;
    DPR=Math.min(1.72,devicePixelRatio||1,Math.sqrt(1.15e6/Math.max(1,r.width*r.height)));
    W=Math.round(r.width*DPR);H=Math.round(r.height*DPR);cv.width=W;cv.height=H;
    const backdrop=makeBg(bgType);
    backdrop.className='b-backdrop';backdrop.setAttribute('aria-hidden','true');
    if(bgCanvas?.parentNode===ov)bgCanvas.replaceWith(backdrop);else ov.prepend(backdrop);
    bgCanvas=backdrop;amb={};locSt={};layout();
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
    if(oldW&&oldH)for(const u of units){
      if(!u.anim)continue;
      const dest=floorPoint(u.anim.tx*W/oldW,u.anim.ty*H/oldH,u);
      u.anim.tx=dest.x;u.anim.ty=dest.y;
    }
  }
  function updateHud(){if(headless||!hudRound)return;hudRound.textContent=`${roundNo}/${maxRounds} раунд`;
    const al=units.filter(u=>u.side==='a');
    const signature=al.map(u=>u.dmg).join(',');
    if(signature===lastMeter)return;
    lastMeter=signature;
    const mx=Math.max(1,...al.map(u=>u.dmg));meterEl.innerHTML=al.map(u=>`<div class="mrow"><img src="${u.hid?ART.url('h:'+u.hid,()=>ART.hero(HMAP[u.hid])):''}"><i style="width:${u.dmg/mx*100}%;background:${ELEM[u.el].c}"></i><span>${fmt(u.dmg)}</span></div>`).join('')}

  // ---------- run ----------
  async function run(o){
    sceneVersion++;
    headless=!!o.headless;speed=requestedSpeed=S.speed||1;fxMode=S.fxMode??(+!!S.lightFx);slowFrames=0;lastDraw=0;lightUntil=0;lastMeter='';maxRounds=o.maxRounds||15;bgType=o.bg||'street';bgOpt=o.bgOpt||{};buffsA=o.buffs||null;
    units=[];fx=[];floats=[];parts=[];tags=[];cam=null;dimT=0;totalDmg=0;roundNo=0;won=false;
    o.ally.forEach((u,i)=>units.push(mkUnit(u,'a',i,buffsA)));o.enemy.forEach((u,i)=>units.push(mkUnit(u,'e',i,null)));
    sprites={a:o.allySprite?Object.assign({},o.allySprite,{el:'light'}):null,e:o.enemySprite?Object.assign({},o.enemySprite,{el:'void'}):null};
    if(buffsA&&buffsA.sprite2&&sprites.a)sprites.a.double=true;
    syn={a:synergy('a'),e:synergy('e')};
    if(!headless){
      ov=document.createElement('div');ov.id='battle';ov.innerHTML=`<canvas class="b-sprites" aria-hidden="true"></canvas>
      <div class="b-top"><div class="b-vs"><span class="b-side a"><i></i><b>${safeText(S.name||'Игрок')}</b></span><em>VS</em><span class="b-side e"><b>${safeText(o.title||'Битва')}</b><i></i></span></div><div class="b-round">1/${maxRounds} раунд</div></div>
      <div class="b-total"><small>Общий урон</small><b>0</b></div>
      <div class="b-meter"></div>
      <div class="b-ctrl"><button class="b-speed" aria-label="Скорость боя">×${speed}</button><button class="b-fx" aria-pressed="${fxMode!==0}">${fxLabels[fxMode]}</button><button class="b-skip">Пропустить</button></div>
      ${syn.a?`<div class="b-syn">Синергия стихий +${Math.round(syn.a*100)}% АТК</div>`:''}
      <div class="b-start"><div class="b-emb"><i></i><span>БИТВА</span></div></div>`;
      document.getElementById('app').appendChild(ov);cv=ov.querySelector('.b-sprites');g=PERF.fast(cv.getContext('2d'));hudRound=ov.querySelector('.b-round');totEl=ov.querySelector('.b-total b');meterEl=ov.querySelector('.b-meter');
      ov.querySelector('.b-speed').onclick=e=>{requestedSpeed=requestedSpeed>=3?1:requestedSpeed+1;S.speed=requestedSpeed;save();e.target.textContent='×'+requestedSpeed;SFX.click()};
      ov.querySelector('.b-fx').onclick=e=>{
        fxMode=(fxMode+1)%fxLabels.length;S.fxMode=fxMode;
        e.currentTarget.setAttribute('aria-pressed',fxMode!==0);
        e.currentTarget.textContent=fxLabels[fxMode];save();
      };
      ov.querySelector('.b-skip').onclick=e=>{
        e.currentTarget.disabled=true;headless=true;floats=[];fx=[];parts=[];tags=[];
        for(const finish of pendingSteps)finish();
      };
      resize();window.addEventListener('resize',resize);
      const faces=units.map(u=>{
        if(u.clanBoss)return null;
        if(!u.hid)return {id:'mob-'+u.mon,view:'front'};
        const d=battleDirection(u);
        return {id:u.hid,view:CombatAnimation.facing(u.hid,d.dx,d.dy).view};
      });
      const turns=faces.filter(Boolean).map(({id,view})=>preloadFighter(id,view,[]));
      turns.push(...units.filter(u=>u.clanBoss).map(u=>u.art.decode?.().catch(()=>{})));
      const ready=faces.filter(Boolean).map(({id,view})=>preloadFighter(id,view,HeroMovement.get(id)?['rest','actions']:['rest']));
      for(const sp of Object.values(sprites)){
        if(sp)ready.push(CombatAnimation.preload('companion-'+sp.d.id,'front',['companions']));
      }
      await Promise.race([Promise.all(turns),new Promise(resolve=>setTimeout(resolve,1400))]);
      const start=now();
      units.forEach(u=>{u.appear=start+440/speed+u.idx*60+(u.side==='e'?120:0)});
      running=true;draw();
      await Promise.all([wait(950),Promise.race([Promise.all(ready),wait(1350)])]);
      const bs=ov.querySelector('.b-start');if(bs)bs.remove();
    } else {W=1000;H=1700;DPR=1;layout()}
    let win=false;
    for(roundNo=1;roundNo<=maxRounds;roundNo++){
      updateHud();
      const order=units.filter(u=>!u.dead).map(u=>({u,initiative:u.st.spd+rnd(0,6)})).sort((a,b)=>b.initiative-a.initiative).map(({u})=>u);
      for(const u of order){if(!alive('a').length||!alive('e').length)break;await turn(u);updateHud()}
      if(alive('a').length&&alive('e').length){await spriteAct('a');if(sprites.a&&sprites.a.double&&alive('e').length)await spriteAct('a');await spriteAct('e')}
      endRound();
      if(!alive('e').length){win=true;break}if(!alive('a').length){win=false;break}
    }
    if(roundNo>maxRounds)roundNo=maxRounds;won=win;if(!headless)await wait(win?1200:650);
    units.forEach(u=>{u.aim=null;u.performance=null});
    fx=[];parts=[];tags=[];
    const ally=units.filter(u=>u.side==='a');const mvp=ally.slice().sort((a,b)=>b.dmg-a.dmg)[0];
    const res={win,rounds:roundNo,mvp,ally,enemyDmg:ally.reduce((a,u)=>a+u.dmg,0)+(sprites.a?sprites.a.dmg||0:0),hpFrac:Object.fromEntries(ally.map(u=>[u.hid,u.dead?0:u.hp/u.maxhp])),enemies:units.filter(u=>u.side==='e')};
    const rewards=o.onResult?await o.onResult(res):[];
    if(o.headless&&!ov){return res}
    if(headless&&ov){headless=false} // restore after skip for UI
    if(!ov||!ov.isConnected){return res}
    updateHud();
    running=false;cancelAnimationFrame(battleRAF);
    ov.querySelector('.b-ctrl').hidden=true;
    await showResult(res,rewards,o);window.removeEventListener('resize',resize);ov.remove();ov=null;CombatAnimation.release();
    return res;
  }
  function showResult(res,rewards,o){
    return new Promise(done=>{
      res.win?SFX.win():SFX.lose();
      const mx=Math.max(1,...res.ally.map(u=>u.dmg)),m=res.mvp;
      const total=res.ally.reduce((sum,u)=>sum+u.dmg,0);
      const resultRewards=rewards&&rewards.length?rwHtml(rewards,'r-rew'):'';
      const el=document.createElement('div');el.className='b-result '+(res.win?'win':'lose');
      el.innerHTML=`<div class="result-scroll">
        <h1 class="r-head">${safeText(o.resultTitle||(res.win?'ПОБЕДА':'ПОРАЖЕНИЕ'))}</h1>
        ${o.resultSub?`<div class="r-sub">${safeText(o.resultSub)}</div>`:''}
        ${m?`<section class="result-mvp"><div class="result-mvp-art"><img src="${m.hid?bigOrSmall(m.hid):monImg(m)}" alt=""></div><div><span class="result-mvp-chip">MVP</span><b class="result-mvp-name">${m.name}</b><div class="result-mvp-dmg">Урон ${fmt(m.dmg)}<span>${(m.dmg/Math.max(1,total)*100).toFixed(1)}% урона отряда</span></div></div></section>`:''}
        <section class="r-bars"><h2>Урон отряда</h2>${res.ally.map(u=>`<div class="mrow" aria-label="${u.name} · ${fmt(u.dmg)}"><img src="${monImg(u)}" alt=""><i style="width:${u.dmg/mx*100}%;background:${ELEM[u.el]?.c||'#b79dff'}"></i><span>${fmt(u.dmg)}</span></div>`).join('')}</section>
        ${!res.win?`<div class="r-tip">Повысьте уровень героев или смените состав отряда.</div>`:''}
      </div><footer class="result-footer">${resultRewards?`<div><h2>Полученные награды</h2>${resultRewards}</div>`:''}
        <button class="btn gold r-ok">Продолжить</button></footer>`;
      ov.appendChild(el);el.querySelector('.r-ok').onclick=()=>{SFX.click();done()};
    });
  }
  return{run,makeBg};
})();
// ===== UI =====
const $=(s,r=document)=>r.querySelector(s);
const heroImg=id=>miniatureSource(id)||'art/icons/nav_heroes.png';
const collectionMini=(id,live=false)=>`<img class="collection-mini" src="${miniatureSource(id,'front')||RIG.frontUrl(id)||heroImg(id)}" alt="${HMAP[id].name}">${live?'<canvas class="showcase" width="112" height="119" aria-hidden="true" hidden></canvas>':''}`;
const spImg=id=>ART.url('s:'+id,()=>ART.sprite(SMAP[id]));
const monImg=u=>u.clanArt|| (u.hid?heroImg(u.hid):ART.url('m:'+u.mon+u.col,()=>ART.monster(u.mon,u.col)));
const stars=n=>'★'.repeat(n);
let curTab='city',sceneRAF=null;
function el(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild}
function toast(m){const c=$('#toast');if(!c)return;const d=document.createElement('div');d.textContent=m;c.appendChild(d);setTimeout(()=>d.remove(),2500)}
function modal(title,body,btns=[{t:'OK',c:'gold'}],opt={}){
  const m=el(`<div class="modal ${opt.className||''}"><div class="mbox" role="dialog" aria-modal="true">${title?`<div class="mt">${title}</div>`:''}<div class="mb"></div><div class="mbtns"></div></div></div>`);
  $('.mbox',m).setAttribute('aria-label',$('.mt',m)?.textContent||'Окно игры');
  const mb=$('.mb',m);if(typeof body==='string')mb.innerHTML=body;else mb.appendChild(body);
  const opener=document.activeElement;
  const close=()=>{m.remove();opt.onClose&&opt.onClose();if(opt.keyboard&&opener?.isConnected)opener.focus({preventScroll:true})};
  btns.forEach(b=>{const x=el(`<button class="btn ${b.c||''}">${b.t}</button>`);x.onclick=()=>{SFX.click();if(b.fn&&b.fn(close)===false)return;close()};$('.mbtns',m).appendChild(x)});
  if(!btns.length)$('.mbtns',m).remove();
  if(opt.dismiss!==false)m.addEventListener('click',e=>{if(e.target===m)close()});
  $('#app').appendChild(m);
  if(opt.keyboard){
    m.addEventListener('keydown',event=>{if(event.key==='Escape'){event.stopPropagation();event.preventDefault();close()}});
    $('button',m)?.focus({preventScroll:true});
  }
  return{m,close};
}
function rwHtml(lines,cls='rws'){return`<div class="${cls}">${lines.map((r,i)=>`<div class="rw" style="animation-delay:${i*60}ms"><span>${(RES[r.k]||{i:ICON.svg('gift','ri')}).i}</span><b>${r.v>0?'+':''}${fmt(r.v)}</b><small>${(RES[r.k]||{n:r.k}).n}</small></div>`).join('')}</div>`}
function claimDock(count,cls=''){
  return `<div class="claim-dock ${cls}"><div class="claim-status"><b>${count?'Доступные награды':'Нет доступных наград'}</b>${count?`<span>${count}</span>`:''}</div><button class="btn ${count?'gold':'gray'} claim-all" ${count?'':'disabled'}>Забрать всё</button></div>`;
}
function grantBatch(rewards){
  const items={};
  for(const reward of rewards){
    for(const [key,value] of Object.entries(reward)){
      if(key==='gear')(items.gear||=[]).push(...value);
      else items[key]=(items[key]||0)+value;
    }
  }
  return grant(items);
}
function showRewards(lines,title='Награды'){if(!lines.length)return;SFX.gacha();modal(title,rwHtml(lines))}
function itemsText(it){return Object.entries(it).map(([k,v])=>`<span>${(RES[k]||{i:ICON.svg('gift','ri')}).i} ${fmt(v)}</span>`).join('')}
function testBuy(price,name,fn){
  if(!price){fn();return}
  modal('Тестовая покупка',`<div style="text-align:center"><div style="font-size:40px">💳</div><b>${name}</b><div style="font-size:26px;font-weight:900;color:var(--gold);margin:6px 0">${price} ₽</div><div class="mut">Это прототип: деньги не списываются, награда выдаётся бесплатно. В релизе здесь будет оплата через RuStore / Google Play / App Store.</div></div>`,
  [{t:'Отмена',c:'gray'},{t:'Купить (тест)',c:'gold',fn:()=>{S.vipSpent+=price;fn();refresh()}}]);
}

const safeText=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PROFILE_TONES={violet:['Сумерки','#a98dff'],cyan:['Неон','#6eedf6'],amber:['Янтарь','#ffbe6e']};
function applyIdentity(){
  const info=NeonAccounts.active;
  if(!info?.nickname)return;
  S.name=info.nickname;S.nickLocked=true;
  S.profile={...S.profile,avatar:info.avatar,accent:info.accent};
}
function openIdentity(onReady,{dismissible=false}={}){
  const identity=NeonAccounts.active;
  let mode=identity?.kind==='cloud'?'nickname':'choose';
  const view=el('<div class="identity-overlay"></div>');
  $('#app').appendChild(view);
  const close=()=>view.remove();
  function finish(){
    save();close();
    onReady?.();
  }
  function form(){
    const hasName=S.nickLocked&&NeonAccounts.validNick(S.name);
    const fieldName=mode==='nickname'||mode==='create'||mode==='guest';
    const internal=mode==='create'||mode==='login';
    return `<form class="identity-form">
      ${fieldName?`<label>Ник в игре<input name="nickname" autocomplete="nickname" maxlength="20" placeholder="Например, Лунный Курьер" required ${hasName&&mode==='create'?'readonly':''} value="${hasName?safeText(S.name):''}"></label>
        <small>Ник выбирается один раз.</small>`:''}
      ${internal?`<label>Игровой логин<input name="login" autocomplete="username" inputmode="email" spellcheck="false" autocapitalize="off" maxlength="42" placeholder="neon.runner" required></label>
        <small>Можно использовать адрес вида neon.runner@neonrift.invalid.</small>
        <label>Пароль<input type="password" name="password" autocomplete="${mode==='create'?'new-password':'current-password'}" minlength="8" maxlength="128" required></label>`:''}
      <p class="identity-error" role="alert"></p>
      <button class="btn gold" type="submit">${mode==='create'?'Создать аккаунт':mode==='login'?'Войти':'Продолжить'}</button>
      ${mode!=='nickname'?'<button class="btn sm gray identity-back" type="button">← Назад</button>':''}
    </form>`;
  }
  function render(){
    view.innerHTML=`<section class="identity-card" role="dialog" aria-modal="true" aria-labelledby="identity-title">
      <h1 id="identity-title">${({choose:'Вход в Неоновый Разлом',create:'Игровой аккаунт',login:'Вход с игровым логином',nickname:'Выберите ник',guest:'Ник курьера'})[mode]}</h1>
      ${mode==='choose'?`<div class="identity-options">
        <button class="btn gold" data-mode="create">Создать игровой аккаунт</button>
        <button class="btn cyan" data-mode="login">Войти с игровым логином</button>
        <small>Игровой аккаунт хранится на этом устройстве.</small>
        <div class="identity-social"><button class="btn sm gray" data-oauth="google" ${NeonAccounts.configured?'':'disabled'}>Google</button><button class="btn sm gray" data-oauth="apple" ${NeonAccounts.configured?'':'disabled'}>Apple</button></div>
        ${NeonAccounts.configured?'':'<small>Google и Apple пока недоступны.</small>'}
        <button class="btn sm gray" data-mode="guest">Продолжить гостем</button>
        ${dismissible?'<button class="btn sm gray identity-close">Закрыть</button>':''}
        <p class="identity-error" role="alert"></p>
      </div>`:form()}
    </section>`;
    const err=$('.identity-error',view);
    $('.identity-close',view)?.addEventListener('click',close);
    $('.identity-back',view)?.addEventListener('click',()=>{mode='choose';render()});
    view.querySelectorAll('[data-mode]').forEach(button=>button.onclick=()=>{
      mode=button.dataset.mode;
      if(mode==='guest'&&S.nickLocked){finish();return}
      render();
    });
    view.querySelectorAll('[data-oauth]').forEach(button=>button.onclick=async()=>{
      button.disabled=true;err.textContent='';
      try{save();await NeonAccounts.oauth(button.dataset.oauth)}
      catch(error){err.textContent=error.message;button.disabled=false}
    });
    const edit=$('form',view);
    if(!edit)return;
    edit.onsubmit=async event=>{
      event.preventDefault();
      const input=new FormData(edit);
      const name=NeonAccounts.nickname(input.get('nickname'));
      if(mode!=='login'&&!NeonAccounts.validNick(name)){
        err.textContent='Ник должен содержать 3–20 букв, цифр, пробелов, дефисов или подчёркиваний.';
        return;
      }
      const button=$('[type=submit]',edit);
      button.disabled=true;err.textContent='';
      try{
        if(mode==='create'){
          const progress=JSON.stringify({...S,name,nickLocked:true});
          await NeonAccounts.deviceSignUp(NeonAccounts.normalizeLogin(input.get('login')),String(input.get('password')),name,progress);
          sessionStorage.setItem('neon_auto_enter','1');location.reload();return;
        }
        if(mode==='login'){
          await NeonAccounts.deviceSignIn(NeonAccounts.normalizeLogin(input.get('login')),String(input.get('password')));
          sessionStorage.setItem('neon_auto_enter','1');location.reload();return;
        }
        if(mode==='nickname')await NeonAccounts.setNickname(name);
        S.name=name;S.nickLocked=true;finish();
      }catch(error){
        err.textContent=error.message||'Не удалось завершить вход.';
        button.disabled=false;
      }
    };
  }
  render();
}

async function openPublicPlayer(name){
  try{
    const p=await NeonAccounts.readPublicPlayer(name);if(!p){toast('Профиль не найден');return}const team=(Array.isArray(p.team)?p.team:[]).filter(h=>h&&HMAP[h.id]),vip=VIP_THRESHOLDS.reduce((v,t,i)=>Number(p.vipXP)>=t?i:v,0);
    modal('Профиль игрока',`<div class="card" style="text-align:center"><img src="${heroImg(HMAP[p.avatar]?p.avatar:team[0]?.id||'pixel')}" style="width:86px;height:86px;object-fit:cover;border-radius:12px;border:2px solid #d9b67e" alt=""><h2>${safeText(p.nickname)}</h2><p>Уровень ${Number(p.level)||1} · VIP ${vip}</p><b>Мощь отряда: ${fmt(arenaSquad(team).reduce((sum,u)=>sum+powerOf(u.st),0))}</b></div><h2>Боевой состав</h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${team.map(h=>`<div class="card" style="text-align:center"><img src="${heroImg(h.id)}" alt="" style="width:100%;max-width:110px;aspect-ratio:1;object-fit:cover;border-radius:8px"><b style="display:block">${safeText(HMAP[h.id].name)}</b><small>Ур. ${Number(h.lvl)||1} · ★ ${Number(h.star)||0}</small></div>`).join('')||'<p>Состав пока не сохранён</p>'}</div>`,[{t:'Закрыть',c:'gray'}]);
  }catch(e){toast(e.message)}
}
function openPlayerProfile(){
  const identity=NeonAccounts.active;
  let avatar=HMAP[S.profile?.avatar]?S.profile.avatar:S.team.find(Boolean)||'pixel';
  let title=S.profile?.title||'',accent=PROFILE_TONES[S.profile?.accent]?S.profile.accent:'violet',adminAccess=false;
  const view=el('<div class="identity-overlay"></div>');
  $('#app').appendChild(view);
  function render(){
    view.innerHTML=`<section class="identity-card player-card" role="dialog" aria-modal="true" aria-labelledby="player-title" style="--profile-accent:${PROFILE_TONES[accent][1]}">
      <header><img class="profile-avatar" src="${heroImg(avatar)}" alt=""><div><h1 id="player-title">${safeText(S.name)}</h1><small>${identity?.kind==='device'?safeText(identity.login+'@neonrift.invalid'):identity?'Облачный аккаунт':'Гость'} · Уровень ${S.plvl}</small></div></header>
      ${identity?.playerNumber!=null?`<div class="player-number"><label>Игровой ID <input class="player-number-value" value="${safeText(identity.playerNumber)}" readonly></label><button type="button" class="btn gray sm copy-player-number" aria-live="polite">Скопировать</button></div>`:''}
      <div class="profile-stat-grid"><div><img src="art/icons/res_vip.png" alt=""><small>VIP</small><b>${vipLevel()}</b></div><div><img src="art/icons/nav_battle.png" alt=""><small>Мощь</small><b>${fmt(teamPower())}</b></div><div><img src="art/icons/nav_heroes.png" alt=""><small>Герои</small><b>${Object.keys(S.heroes).length}</b></div></div><h2>Аватар</h2><div class="profile-avatars" role="group" aria-label="Аватар">${Object.keys(S.heroes).map(id=>`<button type="button" data-avatar="${id}" aria-label="${HMAP[id].name}" aria-pressed="${avatar===id}"><img src="${heroImg(id)}" alt=""></button>`).join('')}</div>
      <h2>Титул</h2><select class="profile-title-pick" aria-label="Титул"><option value="">Без титула</option>${riftTitles().filter(t=>t.ready).map(t=>`<option value="${t.id}" ${title===t.id?'selected':''}>${t.name}</option>`).join('')}</select>
      <h2>Цвет профиля</h2><div class="profile-tones" role="group" aria-label="Цвет профиля">${Object.entries(PROFILE_TONES).map(([key,[label,color]])=>`<button type="button" data-accent="${key}" aria-pressed="${accent===key}" style="--choice:${color}">${label}</button>`).join('')}</div>
      <p class="identity-error" role="alert"></p><button class="btn gold keep-profile">Сохранить оформление</button>
      <a class="btn sm cyan profile-admin" href="admin.html" ${adminAccess?'':'hidden'}>Админ-панель</a>
      <div class="profile-footer"><button class="btn gray sm close-profile">Закрыть</button><button class="btn gray sm settings-profile">${ICON.svg('settings','ri')} Настройки</button><button class="btn gray sm chat-profile">Чат</button>${identity?'<button class="btn gray sm logout">Выйти</button>':'<button class="btn cyan sm login">Войти или создать аккаунт</button>'}</div>
    </section>`;
    view.querySelectorAll('[data-avatar]').forEach(b=>b.onclick=()=>{avatar=b.dataset.avatar;render()});
    view.querySelectorAll('[data-accent]').forEach(b=>b.onclick=()=>{accent=b.dataset.accent;render()});
    $('.profile-title-pick',view).onchange=event=>title=event.currentTarget.value;
    $('.settings-profile',view).onclick=()=>{view.remove();openRiftSettings()};
    $('.chat-profile',view).onclick=()=>{view.remove();openRiftChat()};
    const copyNumber=$('.copy-player-number',view);
    if(copyNumber)copyNumber.onclick=async ()=>{
      const field=$('.player-number-value',view);
      try{await navigator.clipboard.writeText(field.value);copyNumber.textContent='Скопировано'}
      catch{field.focus();field.select()}
    };
    $('.close-profile',view).onclick=()=>view.remove();
    $('.keep-profile',view).onclick=async event=>{
      const button=event.currentTarget;
      button.disabled=true;
      try{
        await NeonAccounts.customize(avatar,accent);
        S.profile={...S.profile,avatar,accent,title};
        save();renderTop();view.remove();
      }catch(error){$('.identity-error',view).textContent=error.message;button.disabled=false}
    };
    const signIn=$('.login',view);
    if(signIn)signIn.onclick=()=>{view.remove();openIdentity(null,{dismissible:true})};
    const logOut=$('.logout',view);
    if(logOut)logOut.onclick=async event=>{
      const button=event.currentTarget;
      button.disabled=true;
      try{save();await NeonAccounts.signOut();location.reload()}
      catch(error){$('.identity-error',view).textContent=error.message;button.disabled=false}
    };
  }
  render();
  if(identity?.kind==='cloud'&&identity.nickname){
    NeonAccounts.admin.identity().then(()=>{
      adminAccess=true;
      if(view.isConnected)$('.profile-admin',view).hidden=false;
    }).catch(()=>{});
  }
}

// ---------- shell ----------
function renderShell(){
  $('#app').innerHTML=`<div id="screen"></div><div id="top"></div><nav id="nav"></nav><div id="toast"></div>`;
  const tabs=[['city','Город'],['battle','Битвы'],['camp','Лагерь'],['heroes','Герои'],['sprites','Спрайты'],['shop','Лавка']];
  $('#nav').innerHTML=tabs.map(([k,n])=>`<button data-k="${k}"><i>${ICON.svg(k==='battle'?'navBattle':k)}</i><span>${n}</span></button>`).join('');
  $('#nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{SFX.click();go(b.dataset.k)});
}
function renderTop(){
  const lead=HMAP[S.profile?.avatar]?S.profile.avatar:S.team.find(Boolean)||'pixel';const need=S.plvl*120;
  const tone=(PROFILE_TONES[S.profile?.accent]||PROFILE_TONES.violet)[1];
  const title=riftTitles().find(item=>item.id===S.profile?.title&&item.ready);
  $('#top').innerHTML=`<button class="ava player-profile" type="button" aria-label="Профиль игрока" style="--player-tone:${tone}"><img src="${heroImg(lead)}" alt=""><b>${S.plvl}</b></button>
  <div class="pinfo"><span class="nm">${safeText(S.name)} <span class="mut">VIP ${vipLevel()}</span></span><span class="pw">⚔ ${fmt(teamPower())}${title?` <span class="active-player-title" title="${title.name}">${title.name}</span>`:''}</span><div class="bar" style="height:4px"><i style="width:${S.pxp/need*100}%"></i></div></div>
  <div class="cur">${ICON.svg('coin')}<b>${fmt(S.gold)}</b></div><div class="cur">${ICON.svg('gem')}<b>${fmt(S.gems)}</b><span class="p" data-go="shop">+</span></div><div class="cur" data-go="summon">${ICON.svg('ticket')}<b>${fmt(S.tickets)}</b></div>`;
  $('.player-profile').onclick=openPlayerProfile;
  $('#top').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>b.dataset.go==='summon'?openSummon():go('shop'));
  // red dots
  const dots={camp:afkPending().mins>=60,heroes:canUpgradeAny(),sprites:S.daily.freeSprite,city:S.daily.freeHero||questReady()};
  $('#nav').querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.k===curTab);
    if(b.dataset.k===curTab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
    b.classList.toggle('dot',!!dots[b.dataset.k])});
}
function refresh(){save();renderTop();if(window.__rerender)window.__rerender()}
function go(tab){curTab=tab;stopScene();const sc=$('#screen');sc.innerHTML='';sc.dataset.tab=tab;window.__rerender=null;({city:scrCity,battle:scrBattle,camp:scrCamp,heroes:scrHeroes,sprites:scrSprites,shop:scrShop})[tab](sc);renderTop();if(S.tut2)setTimeout(()=>TUT.hint(tab),350)}
function stopScene(){if(sceneRAF)cancelAnimationFrame(sceneRAF);sceneRAF=null}
function canUpgradeAny(){return S.team.filter(Boolean).some(id=>{const h=S.heroes[id];const c=lvlCost(h.lvl);return(h.lvl<HeroRank.levelCap(h.star)&&S.gold>=c.gold&&S.exp>=c.exp)||Boolean(heroUpgrade(id)?.ready)})}

// ---------- scene helper ----------
function mountScene(sc,type,hz,draw){
  const wrap=el(`<div class="scene"><canvas></canvas></div>`);sc.appendChild(wrap);const cv=$('canvas',wrap);
  const r=sc.getBoundingClientRect();const D=Math.min(1.6,window.devicePixelRatio||1);const W=Math.round((r.width||400)*D),H=Math.round((r.height||800)*D);cv.width=W;cv.height=H;const g=PERF.fast(cv.getContext('2d'));
  const base=SCENE.render(type,W,H,hz);const st={};const k=W/400;
  const loop=t=>{g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0);draw(g,W,H,t,st,k,base);SCENE.drawAmbient(g,SCENE.ambient(st,W,H,[base.pal.n1,base.pal.n2],26),W,H,t);sceneRAF=requestAnimationFrame(loop)};sceneRAF=requestAnimationFrame(loop);
  return{wrap,W,H};
}
function glowCircle(g,x,y,r,c,a=1){const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,c);rg.addColorStop(1,'transparent');g.globalAlpha=a;g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1}

// ---------- CITY ----------
function scrCity(sc){
  const wrap=el(`<div class="scene"><canvas></canvas></div>`);sc.appendChild(wrap);const cv=$('canvas',wrap);
  const r=sc.getBoundingClientRect();const D=Math.min(1.6,window.devicePixelRatio||1);const W=Math.round((r.width||400)*D),H=Math.round((r.height||800)*D);cv.width=W;cv.height=H;const g=PERF.fast(cv.getContext('2d'));
  const tb=$('#top');CITY.setTop(tb?Math.max(0,(tb.getBoundingClientRect().bottom-r.top)*D-4*D):0);const base=CITY.render(W,H);const st={};
  let lastCity=-Infinity;
  const loop=t=>{
    if(t-lastCity>=30){
      lastCity=t;
      g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0);
      CITY.drawPress(g,W,H,t,st,base);if(!settingsMotionOff())CITY.animate(g,W,H,t);CITY.drawSigns(g,W,H,t,st);
    }
    sceneRAF=requestAnimationFrame(loop);
  };
  sceneRAF=requestAnimationFrame(loop);
  if(!LOC.BGIMG.city){
    const retry=el('<div class="city-art-status" role="status"><button class="btn sm gray">Повторить загрузку города</button></div>');
    sc.appendChild(retry);
    const button=$('button',retry);
    button.onclick=async()=>{
      button.disabled=true;
      await LOC.loadBgs(['city']);
      if(!retry.isConnected)return;
      if(LOC.BGIMG.city)go('city');
      else {button.disabled=false;toast('Город пока недоступен. Проверьте подключение.')}
    };
  }
  const act={summon:openSummon,guild:openGuild,arena:openArena,tower:openRift,sprites:()=>go('sprites'),shop:()=>go('shop'),camp:()=>go('camp')};
  st.dots={summon:S.daily.freeHero,sprites:S.daily.freeSprite,camp:afkPending().mins>=60,guild:S.daily.guildTries>0,arena:S.daily.arena>0,tower:!S.rift||S.rift.date!==today()};
  const pick=e=>{const r=cv.getBoundingClientRect();const fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;return CITY.hit(fx,fy,W,H)};
  cv.addEventListener('pointerdown',e=>{const k=pick(e);if(k){st.press={k,t0:performance.now()};SFX.click()}});
  cv.addEventListener('pointerup',e=>{const k=pick(e);if(st.press&&k===st.press.k){const kk=k;st.fire={k:kk,t0:performance.now()};setTimeout(()=>{st.press=null;if(cv.isConnected)act[kk]()},170)}else st.press=null});
  cv.addEventListener('pointerleave',()=>{st.press=null});
  const side=el('<div class="side city rift-city-widgets"></div>'),sideR=el('<div class="side r city rift-city-widgets"></div>');
  const entries=[
    [side,'portal','События',openRiftEvents,HeroEconomy.active()&&!S.seenScarlet],
    [side,'post','Почта',openRiftMail,riftMailCount()>0],
    [side,'courierB','Рейды',openRiftRelays,S.daily.raids>0],
    [sideR,'bag','Сумка',openBag,false],
    [sideR,'quests','Задания',openQuests,questReady()],
    [sideR,'profile','Профиль',openPlayerProfile,false],
  ];
  for(const [dock,icon,name,action,dot] of entries){
    const button=el(`<button class="sbtn ${dot?'dot':''}"><i>${icon==='post'?'<img class="city-service-art" src="art/icons/side_mail.png" alt="">':icon==='profile'?`<img class="city-service-art profile-service-art" src="${heroImg(S.profile?.avatar&&HMAP[S.profile.avatar]?S.profile.avatar:S.team.find(Boolean)||'pixel')}" alt="">`:ICON.svg(icon)}</i><span>${name}</span></button>`);
    button.onclick=()=>{SFX.click();if(action===openRiftEvents){S.seenScarlet=true;save();button.classList.remove('dot')}action()};
    dock.appendChild(button);
  }
  sc.append(side,sideR);
  if(LOC.BGIMG.city){const py=CITY.mapPt(0,.655,W,H)[1]*r.height;const nb=$('#nav');const lim=(nb?nb.getBoundingClientRect().top-r.top:r.height)-70-3*66;[side,sideR].forEach(c=>c.style.top=Math.max(8,Math.min(py,lim))+'px')}
  const bb=el(`<button class="bigbtn"><i>${ICON.svg('sword')}</i><span><b>Кампания</b><small>Этап ${stageName(S.stage)}</small></span></button>`);bb.onclick=()=>startStage();sc.appendChild(bb);{const nx=nextStageRw();const rd=stageRwReady();const gbar=el(`<div class="goalbar ${rd?'ready':''}">${rd?'Награда кампании готова! Забери':nx?`Цель: пройди этап ${stageName(nx[0])}`:'Все награды кампании собраны'}<br>${nx?rwIcons(nx[1]):''}</div>`);gbar.onclick=()=>{SFX.click();openStageRewards()};sc.appendChild(gbar);requestAnimationFrame(()=>{const n=$('#nav');gbar.style.bottom=((n?n.offsetHeight:70)+24+bb.offsetHeight+8)+'px'})}
  requestAnimationFrame(()=>{const n=$('#nav');if(n)bb.style.setProperty('bottom',(n.offsetHeight+24)+'px','important')});
}
function stageName(s){return`${Math.floor((s-1)/10)+1}-${(s-1)%10+1}`}
const CHAPTERS=['Окраины Неона','Рынок Глитчей','Подземка 404','Неоновые Доки','Башни Корпорации','Облачный Квартал','Ядро Сети','Пустошь Данных','Цитадель Вирусов','Сердце Разлома'];

// ---------- BATTLE TAB ----------
function scrBattle(sc){
  const w=el(`<div class="scroll"></div>`);sc.appendChild(w);
  const render=()=>{const s=S.stage,ch=Math.floor((s-1)/10);
    const rows=[];for(let i=Math.max(1,s-2);i<=s+3;i++){const en=stageEnemies(i);const boss=i%10===0;
      rows.push(`<div class="stg ${i<s?'done':''} ${i===s?'now':''} ${boss?'boss':''}"><div class="n">${boss?ICON.svg('crown','ri big'):stageName(i)}</div><div class="sp"><b style="font-size:13px">${boss?'БОСС · ':''}Этап ${stageName(i)}</b><div class="enemies">${en.map(u=>`<img src="${monImg(u)}">`).join('')}</div></div>${i<s?`<span class="stck">${ICON.svg('check','ri big')}</span>`:i===s?'<button class="btn gold sm go">В бой</button>':`<span class="stck">${ICON.svg('lock','ri big')}</span>`}</div>`)}
    w.innerHTML=`<div class="card" style="background:linear-gradient(135deg,rgba(255,61,138,.25),rgba(58,209,255,.12))"><div class="row"><div class="sp"><div class="title-neon" style="font-size:16px">Глава ${ch+1}</div><div class="mut">${CHAPTERS[ch%CHAPTERS.length]}</div></div><div style="text-align:right"><div class="mut">Ядро врага</div><b>${ICON.svg('crystal','ri')} ${Math.floor(s/12)+1}</b></div></div></div>
    <div class="stage-map card">${rows.join('')}</div>
    <div class="row" style="gap:8px;margin:8px 0"><button class="btn gold sp srw-b ${stageRwReady()?'dot':''}">Награды этапов</button><button class="btn cyan sp form-b">Строй</button></div>
    <div class="h2">Режимы</div>
    <div class="li" data-m="rift"><div class="ic">${ICON.svg('portal')}</div><div class="tx"><b>Неоновый Разлом</b><small>Рогалик: 10 этажей, выбирай баффы. Рекорд: ${S.riftBest}</small></div><button class="btn sm ${S.stage>MODE_LOCK.rift?'cyan':'gray'}">${S.stage>MODE_LOCK.rift?'Войти':'Этап '+stageName(MODE_LOCK.rift)}</button></div>
    <div class="li" data-m="arena"><div class="ic">${ICON.svg('trophy')}</div><div class="tx"><b>Арена</b><small>Рейтинг ${S.arena.pts} · попыток ${S.daily.arena}/5</small></div><button class="btn sm ${S.stage>MODE_LOCK.arena?'cyan':'gray'}">${S.stage>MODE_LOCK.arena?'Войти':'Этап '+stageName(MODE_LOCK.arena)}</button></div>
    <div class="li" data-m="guild"><div class="ic">${ICON.svg('dragon')}</div><div class="tx"><b>Босс гильдии</b><small>Попыток ${S.daily.guildTries}/2 · рекорд ${fmt(S.guild.best)}</small></div><button class="btn sm ${S.stage>MODE_LOCK.guild?'cyan':'gray'}">${S.stage>MODE_LOCK.guild?'Войти':'Этап '+stageName(MODE_LOCK.guild)}</button></div>`;
    const gb=$('.go',w);if(gb)gb.onclick=()=>startStage();$('.srw-b',w).onclick=openStageRewards;$('.form-b',w).onclick=openFormation;
    w.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>({rift:openRift,arena:openArena,guild:openGuild})[x.dataset.m]());
  };render();window.__rerender=render;
}
function teamCheck(){if(!S.team.some(Boolean)){toast('Добавьте героев в отряд!');go('heroes');return false}return true}
function allySprite(){return S.activeSprite?spriteUnit(S.activeSprite,S.core):null}
let stageBusy=false;
async function startStage(){
  if(stageBusy||!teamCheck())return;
  stageBusy=true;
  try{
    const s=S.stage;const en=stageEnemies(s);const ecore=Math.floor(s/12)+1;
    const es=s>=8?{id:'e',d:SPRITES[(s*3)%SPRITES.length],star:Math.min(6,1+Math.floor(s/20)),core:ecore}:null;
    stopScene();
    const res=await Battle.run({title:`Этап ${stageName(s)}${s%10===0?' · БОСС':''}`,ally:playerTeamUnits(),enemy:en,allySprite:allySprite(),enemySprite:es,bg:s%10===0?'ch_core':['forest','ch_market','ch_metro','ch_docks','ch_roof','ch_lab','town','tower'][Math.floor((s-1)/10)%8],bgOpt:{rifts:s%10===0?3:2,floor:Math.floor(s/10)+1},
      onResult:r=>{if(!r.win)return[];const first=S.stage===s;const it={gold:300+s*90,exp:250+s*75};if(first){it.gems=s%10===0?300:30;S.stage++;if(s%10===0)it.tickets=10}
        const lines=grant(it);if(Math.random()<.6){const gk=rollGear(s);S.bag[gk]=(S.bag[gk]||0)+1;lines.push({k:'gear',v:1})}if(Math.random()<.15){const ck='chip'+Math.min(5,Math.floor(s/40));inv()[ck]=(inv()[ck]||0)+1;lines.push({k:ck,v:1})}quest('win');S.stats.wins++;addPxp(20);save();return lines}});
    go(curTab);
    if(res.win&&(s%10===0))toast('Глава пройдена! +10 🎫');
  }finally{
    stageBusy=false;
  }
}

// ---------- CAMP ----------
function scrCamp(sc){
  const team=S.team.filter(Boolean).map(id=>({...HMAP[id],color:ELEM[HMAP[id].el].c}));
  const wrap=el('<div class="scene camp-land"><canvas aria-hidden="true"></canvas></div>');
  const p=el('<section class="camp-rewards" aria-label="Доход лагеря"></section>');
  sc.append(wrap,p);
  const cv=$('canvas',wrap),patrol=CampPatrol.create(cv,team,S.stage);
  let last=-Infinity,navHeight=0;
  const loop=t=>{
    if(!cv.isConnected)return;
    if(t-last>=(settingsMotionOff()?160:15.5)&&!$('.hd2,.identity-overlay')){
      const height=$('#nav').offsetHeight;
      if(height!==navHeight){
        navHeight=height;
        p.style.setProperty('--camp-nav',height+'px');
      }
      patrol.draw(t);last=t;
    }
    sceneRAF=requestAnimationFrame(loop);
  };
  sceneRAF=requestAnimationFrame(loop);
  cv.addEventListener('click',event=>{
    const id=patrol.heroAt(event);
    if(id&&!$('.hd2')){SFX.click();openHero(id)}
  });
  const render=()=>{
    const a=afkPending(),r=afkRates(),h=Math.floor(a.mins/60),m=Math.floor(a.mins%60);
    p.innerHTML=`<div class="camp-rewards-head"><div><h2>Лагерь Курьера</h2>
      <span class="camp-state">${team.length?'<i></i> Отряд на патруле':'Соберите отряд в разделе «Герои»'}</span></div>
      <span class="camp-timer">${h}ч ${m}м <small>/ 12ч</small></span></div>
      <progress class="camp-progress" max="720" value="${a.mins}" aria-label="Время накопления"></progress>
      <div class="camp-payout">${[['gold',a.gold],['exp',a.exp],['gems',a.gems],['gear',a.gear]].map(([k,v])=>`<span title="${RES[k].n}">${RES[k].i}<b>${fmt(v)}</b></span>`).join('')}</div>
      <div class="camp-actions"><button class="btn cyan raid">Быстрый рейд <small>${S.daily.raids>0?'Бесплатная попытка':'Выбрать награду'}</small></button>
      <button class="btn gold claim">Собрать <small>${fmt(r.gold)} золота/мин</small></button></div>`;
    $('.claim',p).onclick=()=>{const a=afkPending();if(a.mins<1){toast('Пока нечего собирать');return}const gear=[];for(let i=0;i<a.gear;i++)gear.push(rollGear(S.stage));S.afkT=Date.now();const l=grant({gold:a.gold,exp:a.exp,gems:a.gems});if(gear.length){grant({gear});l.push({k:'gear',v:gear.length})}quest('afk');showRewards(l,'Доход АФК');refresh()};
    $('.raid',p).onclick=openRiftRelays;
  };
  render();
  window.__rerender=render;
  const iv=setInterval(()=>{if(!p.isConnected)clearInterval(iv);else render()},30000);
}

// ---------- HEROES ----------
let heroLibraryTab='team';
const heroAlbumMilestones=[[4,{gold:12000}],[8,{tickets:3}],[12,{gems:180}],[16,{tickets:5}],[20,{gems:330}],[22,{tickets:10}]];
function scrHeroes(sc){
  let element='all',ownedOnly=false;
  const w=el(`<div class="scroll"></div>`);sc.appendChild(w);
  const render=()=>{
    const owned=Object.keys(S.heroes).sort((a,b)=>powerOf(heroStats(b))-powerOf(heroStats(a)));
    const matches=d=>element==='all'||d.el===element;
    const visible=owned.filter(id=>matches(HMAP[id]));
    const tabs=`<div class="hero-library-tabs" role="group" aria-label="Раздел героев"><button data-lib="team" aria-pressed="${heroLibraryTab==='team'}">${ICON.svg('heroes','ri')} Герои</button><button data-lib="album" aria-pressed="${heroLibraryTab==='album'}">${ICON.svg('book','ri')} Альбом</button></div>`;
    const elements=`<div class="hero-filters" role="group" aria-label="Стихия героев">${[['all','Все'],...Object.entries(ELEM).map(([id,d])=>[id,d.n])].map(([id,label])=>`<button type="button" data-element="${id}" aria-pressed="${id===element}">${id==='all'?'':ELEM[id].i}${label}</button>`).join('')}</div>`;
    function bindTabs(){
      w.querySelectorAll('[data-lib]').forEach(button=>button.onclick=()=>{heroLibraryTab=button.dataset.lib;SFX.click();w.scrollTop=0;render();$('[data-lib="'+heroLibraryTab+'"]',w).focus({preventScroll:true})});
      w.querySelectorAll('[data-element]').forEach(button=>button.onclick=()=>{element=button.dataset.element;render();$('[data-element="'+element+'"]',w).focus({preventScroll:true})});
    }
    if(heroLibraryTab==='album'){
      const list=HEROES.filter(d=>matches(d)&&(!ownedOnly||S.heroes[d.id]));
      const claimed=S.heroAlbumClaims||[];
      const ready=heroAlbumMilestones.filter(([n])=>owned.length>=n&&!claimed.includes(n));
      const next=ready[0]||heroAlbumMilestones.find(([n])=>!claimed.includes(n));
      w.innerHTML=`${tabs}<header class="album-head"><div><h1>Альбом героев</h1><p>Собрано <b>${owned.length} / ${HEROES.length}</b></p></div>
        <div class="album-seal">${ICON.svg('book')}</div>
        <div class="album-progress" role="progressbar" aria-label="Коллекция" aria-valuenow="${owned.length}" aria-valuemax="${HEROES.length}"><i style="width:${owned.length/HEROES.length*100}%"></i></div>
        ${next?`<div class="album-reward"><span>${next[0]} героев ${rwIcons(next[1])}</span>${ready.length?`<button class="btn sm gold album-claim">Забрать ${ready.length>1?ready.length:''}</button>`:''}</div>`:''}</header>
        ${elements}<label class="album-owned"><input type="checkbox" ${ownedOnly?'checked':''}> Только полученные</label>
        ${HeroEconomy.rarityOrder.map(rarity=>{
          const group=list.filter(d=>d.rar===rarity);
          return group.length?`<section class="album-group" style="--grade:${RAR[rarity].c}"><h2>${RAR[rarity].n}</h2>
            <div class="album-grid">${group.map(d=>`<button type="button" class="album-card ${S.heroes[d.id]?'owned':'unowned'}" data-preview="${d.id}" aria-label="${d.name}${S.heroes[d.id]?'':' · не получен'}"><i>${ELEM[d.el].i}</i>
              <img src="${miniatureSource(d.id)}" alt="" loading="lazy"><b>${d.name}</b><small>${S.heroes[d.id]?HeroRank.badge(S.heroes[d.id].star):'Нет в коллекции'}</small></button>`).join('')}</div></section>`:'';
        }).join('')||'<p class="album-empty">Нет героев с этими фильтрами</p>'}`;
      bindTabs();
      $('.album-owned input',w).onchange=event=>{ownedOnly=event.currentTarget.checked;render()};
      w.querySelectorAll('[data-preview]').forEach(button=>button.onclick=()=>openHeroPreview(button.dataset.preview,list.map(d=>d.id)));
      const collect=$('.album-claim',w);
      if(collect)collect.onclick=()=>{
        const pending=ready.filter(([n])=>!(S.heroAlbumClaims||[]).includes(n));
        if(!pending.length)return;
        S.heroAlbumClaims=[...claimed,...pending.map(([n])=>n)];
        showRewards(grantBatch(pending.map(([,reward])=>reward)),'Награды альбома');
        renderTop();render();
      };
      return;
    }
    const locked=HEROES.filter(h=>!S.heroes[h.id]&&matches(h));const syn={};S.team.filter(Boolean).forEach(id=>{const e=HMAP[id].el;syn[e]=(syn[e]||0)+1});const mx=Math.max(0,...Object.values(syn));
    w.innerHTML=`${tabs}<div class="card"><div class="row" style="margin-bottom:8px"><b class="sp">Отряд</b><span class="mut">⚔ ${fmt(teamPower())}</span><button class="btn sm gold frm">Строй</button><button class="btn sm cyan auto" style="margin-left:6px">Авто</button></div>
      <div class="team">${[0,1,2,3,4].map(i=>{const id=S.team[i];return id?`<div class="slot ranked-slot" data-i="${i}"><img src="${heroImg(id)}" alt=""><span class="x">✕</span>${HeroRank.badge(S.heroes[id].star)}</div>`:`<div class="slot" data-i="${i}">+</div>`}).join('')}</div>
      <div class="chips" style="justify-content:flex-start;margin-top:8px">${Object.entries(syn).map(([e,n])=>`<span class="chip" style="border-color:${ELEM[e].c}">${ELEM[e].i} ${ELEM[e].n} ×${n}</span>`).join('')}<span class="chip" style="color:var(--gold)">Синергия: ${mx>=5?'+30%':mx>=4?'+20%':mx>=3?'+10%':'нет'} АТК</span></div>
      <div class="mut">Нажмите на героя, чтобы прокачать или добавить в отряд. 3+ героя одной стихии дают бонус.</div></div>
      <div class="row"><div class="h2 sp">Герои ${owned.length}/${HEROES.length}</div><button class="btn sm gear-all">🎒 Надеть всё</button></div>
      ${elements}
      <div class="grid">${visible.map(id=>heroCard(id)).join('')}${locked.map(d=>`<div class="hc ranked-card lock" data-r="${d.rar}">${collectionMini(d.id)}<span class="rb">${d.rar==='LIM'?'✦ ЛИМ':d.rar}</span><span class="lv">???</span></div>`).join('')}</div>`;
    bindTabs();
    HeroShowcase.watch(w,()=>Boolean($('.hd2,.gacha,.modal,#battle')));
    w.querySelectorAll('.hc[data-id]').forEach(c=>c.onclick=()=>{SFX.click();openHero(c.dataset.id,element==='all'?null:visible)});
    w.querySelectorAll('.slot').forEach(s=>s.onclick=()=>{const i=+s.dataset.i;if(S.team[i]){S.team[i]=null;refresh()}else toast('Выберите героя ниже')});
    $('.frm',w).onclick=openFormation;$('.auto',w).onclick=()=>{const best=Object.keys(S.heroes).sort((a,b)=>powerOf(heroStats(b))-powerOf(heroStats(a))).slice(0,5);S.team=[0,1,2,3,4].map(i=>best[i]||null);refresh();toast('Отряд собран')};
    $('.gear-all',w).onclick=()=>{let n=0;S.team.filter(Boolean).forEach(id=>n+=equipBest(id));refresh();toast(n?`Надето предметов: ${n}`:'Нет лучшего снаряжения')};
  };render();window.__rerender=render;
}
function openHeroPreview(id,selection){
  const o=el('<section class="gacha hero-preview" role="dialog" aria-modal="true" aria-label="Предпросмотр героя"></section>');
  $('#app').appendChild(o);
  let rank=S.heroes[id]?.star||HeroRank.summoned;
  const render=()=>{
    const d=HMAP[id],cap=HeroRank.levelCap(rank);
    const stats=heroStats(id,{lvl:cap,star:rank,gear:{}}),at=selection.indexOf(id);
    o.style.setProperty('--preview-accent',RAR[d.rar].c);
    o.innerHTML=`<header class="hero-preview-top"><button class="btn sm gray prev-close">← Альбом</button>
      <button class="btn sm gray art-only" title="Открыть портрет без интерфейса">${ICON.svg('rifts','ri')} Портрет</button></header>
      <div class="preview-identity"><span class="limited-name">${RAR[d.rar].n}</span><h1>${d.name}</h1><small>${d.title}</small></div>
      <div class="preview-stage"><canvas class="portrait-body" role="img" aria-label="${d.name}"></canvas>
        <div class="preview-mini"><img src="${miniatureSource(id)}" alt=""><canvas width="112" height="119" aria-hidden="true"></canvas></div>
        <button class="preview-left" aria-label="Предыдущий герой">‹</button><button class="preview-right" aria-label="Следующий герой">›</button></div>
      <footer class="preview-footer">
        <div class="preview-rank"><label>Предпросмотр <select aria-label="Звёздность предпросмотра">${Array.from({length:HeroRank.max-HeroRank.starter+1},(_,i)=>{
          const v=i+HeroRank.starter;return `<option value="${v}" ${v===rank?'selected':''}>${v}★</option>`;
        }).join('')}</select></label>${HeroRank.badge(rank)}<strong>Ур. ${cap}</strong></div>
        <div class="hd2-stats">${profileStatLabels(stats)}</div>
        <p class="preview-skill"><b>${d.ult.n}</b> · ${ultDesc(d.ult)}</p>
        ${S.heroes[id]?'<button class="btn gold use-hero">Открыть моего героя</button>':d.rar==='LIM'&&HeroEconomy.events.some(event=>event.hero===id&&HeroEconomy.isOpen(event))?'<button class="btn gold event-hero">К лимитированному призыву</button>':''}
      </footer>`;
    ProfileMotion.mount($('.portrait-body',o),id,()=>bigArt(id));
    const mini=$('.preview-mini canvas',o),context=mini.getContext('2d'),shown=id;
    let previous=-Infinity;
    function miniatureFrame(time){
      if(!mini.isConnected)return;
      requestAnimationFrame(miniatureFrame);
      if(time-previous<1000/24||mini.closest('.hero-preview')?.parentNode.querySelector('.portrait-full'))return;
      previous=time;
      context.clearRect(0,0,mini.width,mini.height);
      const painted=!settingsMotionOff()&&HeroShowcase.draw(context,shown,time,56,111,89);
      mini.parentElement.classList.toggle('painted',painted);
    }
    requestAnimationFrame(miniatureFrame);
    const close=()=>o.remove();
    $('.prev-close',o).onclick=close;
    $('.art-only',o).onclick=()=>openPortrait(id);
    $('select',o).onchange=event=>{rank=+event.target.value;render();$('select',o).focus()};
    $('.preview-left',o).onclick=()=>{id=selection[(at-1+selection.length)%selection.length];render()};
    $('.preview-right',o).onclick=()=>{id=selection[(at+1)%selection.length];render()};
    const owned=$('.use-hero',o);if(owned)owned.onclick=()=>{close();openHero(id)};
    const summon=$('.event-hero',o);if(summon)summon.onclick=()=>{S.limitedWish=id;save();close();openSummon('lim')};
  };
  o.addEventListener('keydown',event=>{if(event.key==='Escape')o.remove()});
  render();$('.prev-close',o).focus();
}
function openPortrait(id){
  const d=HMAP[id];
  const o=el(`<section class="portrait-full" role="dialog" aria-modal="true" aria-label="Портрет ${d.name}"><canvas role="img" aria-label="${d.name}"></canvas>
    <button class="btn sm gray portrait-back">← Назад</button><a href="art/big/${id}.webp" download="neon-rift-${id}.webp" class="btn sm gray">Сохранить арт</a></section>`);
  $('#app').appendChild(o);
  const close=()=>o.remove();
  $('button',o).onclick=close;
  o.addEventListener('keydown',event=>{if(event.key==='Escape')close()});
  ProfileMotion.mount($('canvas',o),id,()=>bigArt(id));
  $('button',o).focus();
}
function heroCard(id){const d=HMAP[id],h=S.heroes[id];const c=lvlCost(h.lvl);const up=(h.lvl<HeroRank.levelCap(h.star)&&S.gold>=c.gold&&S.exp>=c.exp)||Boolean(heroUpgrade(id)?.ready);
  return`<div class="hc ranked-card ${S.team.includes(id)?'inteam':''}" data-id="${id}" data-r="${d.rar}">${collectionMini(id,true)}<span class="rb" style="color:${RAR[d.rar].c}">${d.rar==='LIM'?'✦ ЛИМ':d.rar}</span><span class="el">${ELEM[d.el].i}</span>${up?'<span class="badge">▲</span>':''}${HeroRank.badge(h.star)}<span class="lv">Ур. ${h.lvl}</span></div>`}
function equipBest(id){const h=S.heroes[id];h.gear=h.gear||{};let n=0;GEAR_SLOTS.forEach(s=>{let best=-1;for(let t=5;t>=0;t--)if(S.bag[s.k+t]>0){best=t;break}const cur=h.gear[s.k]??-1;if(best>cur){S.bag[s.k+best]--;if(cur>=0)S.bag[s.k+cur]=(S.bag[s.k+cur]||0)+1;h.gear[s.k]=best;n++}});
  h.imp=h.imp||[null,null];h.chip=h.chip||[null,null,null];const I=inv();const up=(arr,pre)=>{for(let i=0;i<arr.length;i++){let best=-1;for(let t=5;t>=0;t--)if((I[pre+t]||0)>0){best=t;break}const cur=arr[i]??-1;if(best>cur){I[pre+best]--;if(cur>=0)I[pre+cur]=(I[pre+cur]||0)+1;arr[i]=best;n++}}};up(h.imp,'imp');up(h.chip,'chip');return n}
function ultDesc(u){const st={stun:'оглушение',burn:'горение/проклятие',fragile:'хрупкость'}[u.st];const ch=u.ch?` (${Math.round(u.ch*100)}% — ${st})`:'';
  return({aoe:`Урон ${Math.round(u.m*100)}% АТК всем врагам${ch}.`,single:`Удар ${Math.round(u.m*100)}% АТК по самому слабому врагу${ch}.`,multi:`${u.hits} ударов по ${Math.round(u.m*100)}% АТК по случайным врагам${ch}.`,row:`${u.shieldRatio?'Веспера наносит физический, Ауриэль — магический урон. ':''}Урон ${Math.round(u.m*100)}% АТК по заднему ряду${ch}.${u.shieldRatio?' Щит союзникам: '+Math.round(u.shieldRatio*100)+'% макс. HP.':''}`,heal:`Лечит всех союзников на ${Math.round(u.m*100)}% АТК${u.cleanse?' и снимает дебаффы':''}.`,shield:`Щит всем союзникам: ${Math.round(u.m*22)}% макс. HP.`,buff:`Атака союзников +30% на 2 раунда, +${Math.round(u.m*100)} энергии.`,revive:`Воскрешает павшего союзника с ${Math.round(u.m*100)}% HP и лечит всех.`,strip:`Снимает щиты и баффы, урон ${Math.round(u.m*100)}% АТК.`})[u.t]}
const TAPLINES={
 veira:['Тише… розы слышат.','В Разломе тоже бывает весна.','Видишь этот свет? Береги его.'],
 _:['Привет!','Готов к бою!','Чего тебе?'],
 astra:['Ой… не смотри так…','Звёзды говорят, ты милый…','Хи-хи, щекотно!'],
 volta:['Хмф! Не трогай!','Б-бака! Заряд на 100%!','Ещё раз — и выстрелю!'],
 phoenix:['Ах! Я же вспыхну…','Не надо так близко…','Лечить тебя не буду! …Ладно, буду.'],
 glitch:['Как ты смеешь касаться Императрицы?','Ош-шибка… я не покраснела!','Ты в моём списке. Пока — в хорошем.'],
 nyx:['…Ты меня видишь?','Не трогай капюшон!','Тише… я в тени.'],
 lyra:['Это для тебя — муа! ♪','Спеть ещё раз?','Ты мой фанат номер один!'],
 mila:['Дроп через 3… 2… ой!','Не сбивай ритм!','Хочешь трек про тебя? ♪'],
 tesla:['Эй, это не кнопка!','Ты что, хочешь починиться?','Не смотри, я в мазуте…'],
 pyro:['Горячо, да?','Огонька не найдётся? У меня есть!','Жги со мной!'],
 bastion:['Я — твой щит.','Ни один враг не пройдёт.','Стой за мной.'],
 rain:['А? Я задумался…','Кажется, будет гроза.','Ой, током не ударило?'],
 murr:['Мррр…','Почеши за ушком — и я твой.','Мяу. В смысле — цель на прицеле.'],
 grom:['ХА! Видел бицепс?','Сила — в громе!','Давай, бей — не почувствую!'],
 cipher:['Доступ запрещён.','Твои данные уже у меня.','Взлом… шучу.'],
 zhar:['Кулаки чешутся!','Раунд два?','Жарко будет!'],
 raven:['Тьма приветствует тебя.','Перо на удачу.','Я вижу твою судьбу…'],
 scrap:['Всё починю!','Из хлама — в броню!','Класс!'],
 pixel:['GG!','Пис!','Лагает? Не я!'],
 sol:['Солнце с тобой!','Хорошего дня!','Улыбнись!'],
 kairos:['Время на моей стороне.','Ты тратишь моё время… но мне нравится.','Хм. Смело.'],
 silas:['…Не отвлекай.','Буря близко.','Ладно. Ты ничего.']};
function rigShow(o,id){
  const cv=$('.rigcv',o),box=cv.parentNode,g=cv.getContext('2d'),hero=HMAP[id];
  const inst={profile:true},height=215,x=140,base=268,duration=540;
  const effect=PERF.star(ELEM[hero.el].c);
  const bubble=document.createElement('span');
  bubble.className='tapbub';
  bubble.setAttribute('role','status');
  let start=-Infinity,bubbleTimer,lastLine='';
  CombatAnimation.preload(id,'front',['rest']);
  box.onclick=()=>{
    const t=performance.now();
    if(t-start>=duration)start=t;
    SFX.click();
    const choices=(TAPLINES[id]||TAPLINES._).filter(line=>line!==lastLine);
    bubble.textContent=lastLine=pick(choices);
    box.appendChild(bubble);
    clearTimeout(bubbleTimer);
    bubbleTimer=setTimeout(()=>bubble.remove(),1800);
  };
  function loop(t){
    if(!cv.isConnected){clearTimeout(bubbleTimer);return}
    const elapsed=Math.max(0,t-start);
    const still=settingsMotionOff(),active=!still&&elapsed<duration;
    const phase=active?Math.min(23,Math.floor(elapsed/duration*24))/23:1;
    const nod=active?Math.sin(phase*Math.PI)**2:0;
    g.setTransform(1,0,0,1,0,0);
    g.clearRect(0,0,cv.width,cv.height);
    g.save();
    g.translate(x,base);
    g.translate(0,-3.5*nod);
    g.rotate(-.022*nod);
    const showcased=!still&&HeroShowcase.draw(g,id,t,0,0,height);
    if(!showcased&&!RIG.draw(g,id,'idle',still?0:t,0,0,0,height,false,inst)){
      const im=ART.get('h:'+id,()=>ART.hero(hero));
      if(im.ready){
        const w=height*im.width/im.height;
        g.drawImage(im,-w/2,-height,w,height);
      }
    }
    g.restore();
    if(active){
      g.globalAlpha=nod*.86;
      for(let i=0;i<3;i++){
        const size=(22+i*7)*(1+phase*.35);
        const px=x+(i===0?-1:1)*(47+i*13+phase*23);
        const py=base-height*(.68+i*.10+phase*.17);
        g.drawImage(effect,px-size/2,py-size/2,size,size);
      }
      g.globalAlpha=1;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
// Keep the profile responsive while its full-resolution portrait loads.
const BIG=new Map();
function bigArt(id){
  if(!BIG.has(id)){
    if(BIG.size>=3)BIG.delete(BIG.keys().next().value);
    const portrait={image:ART.get('h:'+id,()=>ART.hero(HMAP[id]))};
    BIG.set(id,portrait);
    const im=new Image();
    im.onload=()=>{portrait.image=im};
    im.src=`art/big/${id}.webp`;
  }
  return BIG.get(id).image;
}
function heroList(){return Object.keys(S.heroes).sort((a,b)=>powerOf(heroStats(b))-powerOf(heroStats(a)))}
function heroRankPanel(id,previous){
  const h=S.heroes[id],rank=h.star,upgrade=heroUpgrade(id);
  const transition=previous!==undefined;
  const display=HeroRank.badge(rank);
  const progress=upgrade?upgrade.personal+(upgrade.needsCopy?0:Math.min(upgrade.wildcard,HMAP[id].rar==='UR'?S.urShard:0)):0;
  let details='';
  if(upgrade){
    const before=heroStats(id),after=heroStats(id,null,rank+1);
    const gains=[['АТК','atk'],['ХП','hp'],['ЗАЩ','def']].map(([label,k])=>`<span>${label} <b>+${fmt(after[k]-before[k])}</b></span>`).join('');
    details=`<div class="rank-next">${display}<span aria-hidden="true">›</span>${HeroRank.badge(rank+1)}</div>
      <div class="rank-gains">${gains}</div><div class="rank-cap">Предел уровня <b>${HeroRank.levelCap(rank)} → ${HeroRank.levelCap(rank+1)}</b></div>
      <div class="row"><span class="sp">Осколки героя</span><b>${h.shards} / ${upgrade.need}</b></div>
      ${HMAP[id].rar==='UR'?`<div class="row"><span class="sp">Универсальные UR</span><b>${S.urShard}</b></div>`:''}
      <div class="bar" aria-label="Осколки ${progress} из ${upgrade.need}"><i style="width:${progress/upgrade.need*100}%"></i></div>
      <button class="btn ${upgrade.ready?'gold':'gray'} star" ${upgrade.ready?'':'disabled'}>Повысить до ${rank+1}★</button>
      <small>${upgrade.needsCopy?'Для повышения нужна копия этого героя. ':''}Повторный призыв даёт ${HeroRank.duplicateShards} личных осколков.</small>`;
  }else details='<p class="rank-max">Достигнута максимальная звёздность.</p>';
  return `<section class="rank-panel"><h2>Звёзды · ${rank}/${HeroRank.max}</h2>
    ${transition?`<div class="rank-promotion" role="status"><span>${HeroRank.badge(previous)}</span><span aria-hidden="true">›</span><b>${display}</b></div>`:upgrade?'':`<div class="rank-next">${display}</div>`}${details}</section>`;
}
const profileStats=[
  ['Атака','atk','sword'],['Здоровье','hp','life'],['Защита','def','shield'],['Скорость','spd','wind'],
];
function profileStatLabels(stats){
  return profileStats.map(([name,key,icon])=>`<span title="${name}" aria-label="${name} ${stats[key]}">${ICON.svg(icon)}<b>${fmt(stats[key])}</b></span>`).join('');
}
function openHero(id,selection=null){
  const d=HMAP[id];const ec=ELEM[d.el].c;
  const o=el(`<div class="hd2" style="--ec:${ec};--rc:${RAR[d.rar].c}"></div>`);$('#app').appendChild(o);
  const RN=Object.fromEntries(Object.entries(RAR).map(([key,rarity])=>[key,rarity.n]));
  const render=()=>{const h=S.heroes[id],s=heroStats(id),c=lvlCost(h.lvl);
    const plan=HeroRank.planLevels(h,S.gold,S.exp,10,lvlCost);
    const room=Math.max(0,plan.ceiling-h.lvl),batch=plan.steps;
    const maxed=h.lvl>=MAX_HERO_LEVEL;
    const canLevel=batch>0,canBatch=batch>=2;
    const inT=S.team.includes(id),canStar=heroUpgrade(id)?.ready;
    const maxPlan=HeroRank.planLevels(h,S.gold,S.exp,MAX_HERO_LEVEL,lvlCost);
    o.innerHTML=`<canvas class="big" role="img" aria-label="${d.name}"></canvas>
    <div class="hd2-top"><button class="hd2-back">‹</button>
      <div class="hd2-name"><div class="pl"><i style="background:${ec}">${ELEM[d.el].i}</i><b>${d.name}</b></div><small>${RN[d.rar]} · ${d.title}</small><div class="hero-rank-head">${HeroRank.badge(h.star)}</div></div></div>
    <div class="hd2-side">
      <button data-p="info"><i>${ICON.svg('book')}</i><span>Инфо</span></button>
      <button data-p="portrait"><i>${ICON.svg('star')}</i><span>Портрет</span></button>
      <button data-p="gear"><i>${ICON.svg('bag')}</i><span>Снаряж.</span></button>
      <button data-p="star"${canStar?' class="dot"':''}><i>${ICON.svg('star')}</i><span>Звёзды</span></button>
      <button data-p="aw"><i>${ICON.svg('awaken')}</i><span>Пробужд.</span></button>
      <button data-p="team"><i>${ICON.svg(inT?'check':'heroes')}</i><span>${inT?'В отряде':'В отряд'}</span></button></div>
    <button class="hd2-arr l">‹</button><button class="hd2-arr r">›</button>
    <button type="button" class="mini" aria-label="Реакция героя"><i></i><i></i><i></i><i></i><canvas class="rigcv" width="280" height="300" aria-hidden="true"></canvas></button>
    <div class="hd2-lv"><div class="cls">${CLS[d.cls].i} ${CLS[d.cls].n} · ${ELEM[d.el].i} ${ELEM[d.el].n}</div><div class="lv"><b>${h.lvl}</b><small>/${Math.max(h.lvl,plan.ceiling)}</small></div><em>LEVEL</em><div class="pw"><span>${fmt(powerOf(s))}</span><i>${ICON.svg('sword')}</i></div></div>
    <div class="hd2-panel">
      <div class="hd2-stats">${profileStatLabels(s)}</div>
      <div class="hd2-sk"><div class="sk ult" data-p="info"><i style="--ec:${ec}">${ICON.svg('crown')}</i><small>Ульта</small></div><div class="sk"><i>${ICON.svg('shard')}</i><small>${ELEM[d.el].n}</small></div><div class="sk"><i>${ICON.svg('medal')}</i><small>${CLS[d.cls].n}</small></div><button type="button" class="sk rank-shortcut" data-p="star">${HeroRank.badge(h.star)}<small>Звёзды</small></button></div>
      ${maxPlan.steps>10?`<div class="level-limit"><button class="level-rush">Поднять до ${h.lvl+maxPlan.steps}</button></div>`:''}
      ${room?'':`<div class="level-limit">${maxed?'Достигнут максимальный уровень':h.lvl>plan.ceiling?`Уровень сохранён · предел ранга ${plan.ceiling}`:`Предел уровня · ${plan.ceiling}`}</div>`}
      <div class="hd2-btns"><button class="btn ${canLevel||(!room&&!maxed)?'gold':'gray'} l1"${maxed?' disabled':''}>${room?`↑ Уровень <small>${ICON.svg('coin','ri')}${fmt(c.gold)} ${ICON.svg('book','ri')}${fmt(c.exp)}</small>`:maxed?'Максимальный уровень':'Открыть новый предел'}</button><button class="btn ${canBatch?'cyan':'gray'} l10"${canBatch?'':' disabled'}>${room?'+'+(canBatch?batch:Math.min(10,room)):'✦'}</button></div>
    </div>
    <div class="hd2-pop"></div>`;
    ProfileMotion.mount($('.big',o),id,()=>bigArt(id));rigShow(o,id);
    $('.hd2-back',o).onclick=()=>{o.remove();refresh()};
    const L=selection||heroList(),ix=L.indexOf(id);$('.hd2-arr.l',o).onclick=()=>{SFX.click();o.remove();openHero(L[(ix-1+L.length)%L.length],selection)};$('.hd2-arr.r',o).onclick=()=>{SFX.click();o.remove();openHero(L[(ix+1)%L.length],selection)};
    $('.l1',o).onclick=()=>room?lvl(1):pop('star');$('.l10',o).onclick=()=>bulkLevels(10);
    const rush=$('.level-rush',o);if(rush)rush.onclick=()=>bulkLevels(MAX_HERO_LEVEL);
    o.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{SFX.click();pop(b.dataset.p)});
    // swipe left/right to switch hero
    let sx=null;o.ontouchstart=e=>{sx=e.touches[0].clientX};o.ontouchend=e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>70&&!$('.hd2-pop.on',o)){o.remove();openHero(L[(ix+(dx<0?1:-1)+L.length)%L.length],selection)}};
  };
  const pop=(k,from)=>{const h=S.heroes[id],P=$('.hd2-pop',o);
    if(k==='portrait'){openPortrait(id);return}
    if(k==='team'){const i=S.team.indexOf(id);if(i>=0)S.team[i]=null;else{const e=S.team.indexOf(null);if(e<0){toast('Отряд полон — уберите кого-то');return}S.team[e]=id}save();render();renderTop();toast(S.team.includes(id)?'Добавлен в отряд':'Убран из отряда');return}
    let html='';
    if(k==='info')html=`<div class="h2">Ульта</div><div class="card"><b style="color:${ec}">✦ ${d.ult.n}</b><div class="mut" style="margin-top:4px">${ultDesc(d.ult)} Срабатывает при 100 энергии.</div><div class="mut" style="margin-top:6px"><b>Тип урона:</b> ${d.ult.tru?'чистый (игнорирует защиту) в ульте, ':''}${CLS[d.cls].dt==='mag'?'магический':'физический'} в обычных атаках. Броня ${fmt(heroStats(id).def)} · Сопротивление ${fmt(heroStats(id).res)} · Пробивание ${Math.round(heroStats(id).pen*100)}%</div><div class="mut" style="margin-top:8px;font-style:italic">«${d.lore}»</div></div>`;
    if(k==='gear')html=`<div class="h2">Снаряжение</div><div class="card"><div class="gear">${GEAR_SLOTS.map(sl=>{const t=(h.gear||{})[sl.k];return`<button class="gslot" data-equip-slot="${sl.k}" type="button" style="--gc:${t!=null?GEAR_TIERS[t].c:'#3a2a5a'};${t!=null?`background-image:url(art/icons/frame_${t+1}.png);background-size:100% 100%;border-color:transparent;box-shadow:none`:''}">${gearArt(sl.k,t,d.cls,44)||sl.i}<small>${t!=null?gearName(sl.k,t):sl.n}</small></button>`}).join('')}</div>${(()=>{const im=h.imp||[null,null],ch=h.chip||[null,null,null];const sl=(row,t,n)=>`<div class="gslot" style="--gc:${t!=null?ITC[t]:'#3a2a5a'};${t!=null?`background-image:url(art/icons/frame_${t+1}.png);background-size:100% 100%;border-color:transparent;box-shadow:none`:''}">${itemBig(row,t??0,40,t==null)}<small>${t!=null?ITIER[t]:n}</small></div>`;let ia=1,ih=1,cd=1,cc=0;im.forEach(t=>{if(t!=null){ia*=1+IMP_V[t]}});ch.forEach(t=>{if(t!=null){cd*=1+CHIP_DEF[t];cc+=CHIP_CR[t]}});return`<div class="h2" style="margin-top:10px">Импланты и чипы</div><div style="display:flex;gap:5px;justify-content:center;flex-wrap:wrap">${im.map(t=>sl(0,t,'Имплант')).join('')}${ch.map(t=>sl(1,t,'Чип')).join('')}</div><div class="mut" style="text-align:center;margin-top:4px">АТК/ХП ${pct(ia-1)} · ЗАЩ ${pct(cd-1)} · Крит ${pct(cc)}</div>`})()}<button class="btn cyan eq" style="width:100%;margin-top:10px">Надеть лучшее</button><button class="btn sm gray fg" style="width:100%;margin-top:6px">Кузница имплантов и чипов</button></div>`;
    if(k==='star')html=heroRankPanel(id,from);
    if(k==='aw')html=awHtml(id);
    P.innerHTML=`<div class="in">${html}<button class="btn gray cl" style="width:100%;margin-top:6px">Закрыть</button></div>`;P.classList.add('on');
    P.onclick=e=>{if(e.target===P||e.target.classList.contains('cl'))P.classList.remove('on')};
    const awb=$('.awb',P);if(awb)awb.onclick=()=>{if(awUp(id)){render();renderTop();pop('aw')}};const fgb=$('.fg',P);if(fgb)fgb.onclick=()=>{P.classList.remove('on');openForge()};const eq=$('.eq',P);if(eq)eq.onclick=()=>{const n=equipBest(id);toast(n?'Снаряжение улучшено':'Нет лучшего снаряжения');save();render();renderTop();pop('gear')};
    P.querySelectorAll('[data-equip-slot]').forEach(button=>button.onclick=()=>openHeroGearSlot(id,button.dataset.equipSlot,()=>{render();renderTop();pop('gear')}));
    const st=$('.star',P);
    if(st)st.onclick=()=>{
      const upgrade=heroUpgrade(id);
      if(!upgrade?.ready)return;
      const previous=h.star;
      h.shards-=upgrade.personal;
      S.urShard-=upgrade.wildcard;
      h.star++;
      save();SFX.ur();
      render();
      renderTop();pop('star',previous);
    };
  };
  const bulkLevels=n=>{
    const h=S.heroes[id],plan=HeroRank.planLevels(h,S.gold,S.exp,n,lvlCost);
    if(plan.steps<2)return;
    modal('Повышение уровня',`<div class="bulk-level"><span>Ур. ${h.lvl}</span><i>→</i><strong>Ур. ${h.lvl+plan.steps}</strong></div>
      <div class="bulk-price">${RES.gold.i} ${fmt(plan.gold)} · ${RES.exp.i} ${fmt(plan.exp)}</div>`,
      [{t:'Отмена',c:'gray'},{t:'Повысить',c:'gold',fn:()=>lvl(n)}]);
  };
  const lvl=n=>{
    const h=S.heroes[id];
    const plan=HeroRank.planLevels(h,S.gold,S.exp,n,lvlCost);
    if(!plan.steps){
      if(h.lvl>=plan.ceiling&&h.lvl<MAX_HERO_LEVEL)pop('star');
      else toast('Не хватает золота или опыта');
      return;
    }
    S.gold-=plan.gold;S.exp-=plan.exp;h.lvl+=plan.steps;
    quest('lvl',plan.steps);SFX.heal();save();render();renderTop();
  };
  render();
}

// ---------- SUMMON ----------
// ---------- summon calendar ----------
function cal(){S.cal=S.cal||{n:0,last:''};return S.cal}
function calReady(){const c=cal();return c.n<CALENDAR_DAYS&&c.last!==today()}
function openSummonCalendar(){
  const o=el(`<section class="gacha fx2 reward-screen calendar-screen"></section>`);$('#app').appendChild(o);
  const render=()=>{const c=cal(),rd=calReady();
    const scroll=$('.reward-body',o);
    const savedScroll=scroll?.scrollTop;
    o.innerHTML=`<header class="reward-top row"><button class="btn sm gray back">← Назад</button><span class="sp"></span><span class="chip">${ICON.svg('ticket','ri')} ${S.tickets}</span></header>
    <div class="calendar-summary">
      <div class="c99h"><b>${CALENDAR_TOTAL}</b><span>ПРИЗЫВОВ</span></div>
      <p class="c99s">Ежедневные купоны и подарки за особые дни.<br><b>${calendarTickets(c.n)} / ${CALENDAR_TOTAL}</b> купонов · день <b>${c.n} / ${CALENDAR_DAYS}</b></p>
    </div>
    <div class="reward-body">
      <div class="c99g">${Array.from({length:CALENDAR_DAYS},(_,i)=>{const d=i+1,b=CAL_BONUS[d],got=d<=c.n,now=d===c.n+1&&rd;
        return`<div class="c99c ${got?'got':''} ${now?'now':''} ${b?'big':''}" ${now?'aria-current="step"':''}><small>${d}</small><span>${b?RES[Object.keys(b)[0]].i:ICON.svg('ticket','ri')}</span>${got?`<i>${ICON.svg('check','ri')}</i>`:''}</div>`}).join('')}</div>
    </div>
    <footer class="claim-dock">
      <div class="claim-status"><b>${c.n>=CALENDAR_DAYS?'Все 100 дней пройдены':rd?`День ${c.n+1} · ${calendarDayTickets(c.n+1)} купонов${CAL_BONUS[c.n+1]?' и подарок':''}`:'Сегодняшняя награда получена'}</b><span>${c.n}/${CALENDAR_DAYS} дней</span></div>
      <button class="btn ${rd?'gold':'gray'} clm" ${rd?'':'disabled'}>${c.n>=CALENDAR_DAYS?'Календарь пройден':rd?'Забрать награду':'Следующая награда завтра'}</button>
    </footer>`;
    $('.back',o).onclick=()=>{o.remove();refresh()};
    const body=$('.reward-body',o);
    if(savedScroll!==undefined)body.scrollTop=savedScroll;
    else if(c.n>=10){
      const current=o.querySelectorAll('.c99c')[Math.min(CALENDAR_DAYS-1,c.n)];
      body.scrollTop=current.getBoundingClientRect().top-body.getBoundingClientRect().top-body.clientHeight*.35;
    }
    $('.clm',o).onclick=()=>{
      if(!calReady())return;
      c.n++;c.last=today();
      const bonus=CAL_BONUS[c.n]||{};
      const lines=grant({...bonus,tickets:calendarDayTickets(c.n)+(bonus.tickets||0)});
      renderTop();render();showRewards(lines,`4096 призывов · день ${c.n}`);
    };
  };
  render();
}

// ---------- summon terminal: banners, element, signal ----------
const BANNERS={
  prem:{n:'Премиум',sub:'Неоновый Фестиваль'},
  lim:{n:'Лимит',sub:'Собор алых крыльев'},
  norm:{n:'Обычный',sub:'Уличный набор',cost1:30000,cost10:270000},
  fr:{n:'Дружеский',sub:'Сердечки друзей',cost1:100,cost10:1000},
};
const summonRates=banner=>Object.entries(HeroEconomy.rates[banner]).map(([rarity,value])=>`${RAR[rarity].n} ${value}%`).join(' · ');
const SIG_NEED=1000;
function collectHero(d){
  const isNew=!S.heroes[d.id];
  if(isNew)S.heroes[d.id]={lvl:1,star:HeroRank.summoned,shards:0,gear:{}};
  else S.heroes[d.id].shards=(S.heroes[d.id].shards||0)+HeroRank.duplicateShards;
  return {id:d.id,rar:d.rar,isNew,star:HeroRank.summoned};
}
function heroPullCard(r){
  return {id:r.id,img:miniatureSource(r.id,'front')||heroImg(r.id),name:HMAP[r.id].name,rar:r.rar,isNew:r.isNew,star:r.star};
}
function pullFromBanner(b){S.totalPulls++;const rar=HeroEconomy.roll(b,Math.random());let pool=HEROES.filter(h=>h.rar===rar);const el=S.sigEl;if(el&&Math.random()<.5){const p2=pool.filter(h=>h.el===el);if(p2.length)pool=p2}
  return collectHero(pick(pool))}
function signalPick(onDone){const el=S.sigEl||'light';const list=HEROES.filter(h=>h.rar==='SSR'&&h.el===el);
  const m=modal('Сигнал готов! Выбери SSR',`<div class="mut" style="text-align:center;margin-bottom:8px">Стихия: ${ELEM[el].i} ${ELEM[el].n}</div><div class="grid" style="grid-template-columns:repeat(3,1fr)">${list.map(h=>`<div class="hc ranked-card" data-s="${h.id}" data-r="SSR">${collectionMini(h.id)}${HeroRank.badge(HeroRank.summoned)}<span class="lv">${h.name}</span></div>`).join('')}</div>`,[{t:'Позже',c:'gray'}]);
  m.m.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{const id=x.dataset.s;S.signal-=SIG_NEED;const hero=collectHero(HMAP[id]);save();m.close();pullAnim([heroPullCard(hero)],onDone)})}

function pullHero(forceUR,banner='prem',featured=HeroEconomy.featured(S.limitedWish).hero){
  const limited=banner==='lim';
  const mark={legendary:limited?S.eventLegendPity:S.premLegendPity,mythic:S.pity,limited:S.eventPity};
  const rarity=HeroEconomy.roll(banner,Math.random(),mark,forceUR);
  const next=HeroEconomy.advance(banner,rarity,mark);
  S.totalPulls++;
  S.pity=next.mythic;S.eventPity=next.limited;
  if(limited)S.eventLegendPity=next.legendary;
  else S.premLegendPity=next.legendary;
  if(rarity==='LIM')return collectHero(HMAP[featured]);
  let pool=HEROES.filter(h=>h.rar===rarity);
  if(rarity!=='UR'&&S.sigEl&&Math.random()<.5){
    const focused=pool.filter(h=>h.el===S.sigEl);
    if(focused.length)pool=focused;
  }
  const wished=HMAP[S.wish];
  return collectHero(!limited&&rarity==='UR'&&wished?.rar==='UR'&&Math.random()<.5?wished:pick(pool));
}
function openSummon(initial='prem'){let bn=typeof initial==='string'&&BANNERS[initial]?initial:'prem';S.signal=S.signal||0;S.hearts=S.hearts||0;
  const o=el('<section class="gacha summon-screen"></section>');$('#app').appendChild(o);
  const render=()=>{const w=HMAP[S.wish]||HMAP.astra,B=BANNERS[bn],sel=S.sigEl;
    const tabs=`<div class="bnt">${Object.entries(BANNERS).map(([k,b])=>`<button class="${bn===k?'on':''}" data-b="${k}">${b.n}</button>`).join('')}</div>`;
    const elems=`<div class="card" style="margin-top:10px"><div class="row"><b class="sp">Стихия-фокус</b><small class="mut">50% героев выбранной стихии</small></div><div class="elx">${['any',...Object.keys(ELEM)].map(k=>`<button class="${(sel||'any')===k?'on':''}" data-e="${k}" style="--ec:${k==='any'?'#fff':ELEM[k].c}">${k==='any'?'Все':ELEM[k].i+' '+ELEM[k].n}</button>`).join('')}</div></div>`;
    let body='';
    if(bn==='prem'){body=`<div class="gbanner"><img src="${heroImg(S.wish)}"><div class="gt"><span class="chip" style="background:var(--pink)">ИВЕНТ</span><b>Неоновый Фестиваль</b><small>Шанс UR-героя «${w.name}» — 50% от всех UR!</small></div><div class="rate">${summonRates(bn)}</div></div>
      <div class="card" style="margin-top:10px"><div class="row"><span class="sp">Гарант мифа через <b style="color:var(--gold)">${Math.max(1,HeroEconomy.mythicGuarantee-S.pity)}</b></span><button class="btn sm cyan wish">Сменить желание</button></div><div class="bar" style="margin-top:6px"><i style="width:${Math.min(100,S.pity/HeroEconomy.mythicGuarantee*100)}%"></i></div><small class="mut">Легенда или выше через ${Math.max(1,HeroEconomy.legendaryGuarantee-S.premLegendPity)} призывов</small>
      <div class="row" style="margin-top:10px"><span class="sp">Очки сигнала <b style="color:#9ff3ff">${Math.min(S.signal,SIG_NEED)}</b> / ${SIG_NEED}</span>${S.signal>=SIG_NEED?'<button class="btn sm gold sig">Выбрать SSR</button>':'<small class="mut">+10 за призыв</small>'}</div><div class="bar sigb" style="margin-top:6px"><i style="width:${Math.min(100,S.signal/SIG_NEED*100)}%"></i></div>
      <div class="row" style="margin-top:8px"><span class="mut sp">Призвано: <b style="color:#fff">${S.totalPulls}</b> / ${CALENDAR_TOTAL}</span>${!S.firstTen?'<span class="chip" style="color:var(--gold)">Первый ×10 = гарант UR!</span>':''}</div></div>
      ${skipPullControl()}<div class="row"><button class="btn sp p1 ${S.daily.freeHero?'gold dot':''}">${S.daily.freeHero?'Бесплатно ×1':`×1 · ${S.tickets>=1?ICON.svg('ticket','ri')+'1':ICON.svg('gem','ri')+'300'}`}</button><button class="btn pink sp p10">×10 · ${S.tickets>=10?ICON.svg('ticket','ri')+'10':ICON.svg('gem','ri')+'2800'}</button></div>`}
    else if(bn==='lim'){
      const event=HeroEconomy.featured(S.limitedWish);
      const featured=HMAP[event.hero],active=HeroEconomy.isOpen(event),left=Math.max(0,Math.ceil((event.end-Date.now())/86400000));
      const until=new Intl.DateTimeFormat('ru',{timeZone:'UTC',dateStyle:'long'}).format(event.end-1);
      const pity=Math.max(1,HeroEconomy.limitedGuarantee-S.eventPity);
      body=`<div class="limited-banner"><img src="art/big/${featured.id}.webp" alt="">
        <div class="limited-copy"><span class="limited-name">✦ Лимитированная</span><b>${event.title}</b><strong>${featured.name}</strong>
        <small>${active?`До ${until} · ${left} дн.`:'Событие завершено'}</small></div></div>
        <section class="card limited-stats"><label class="row"><b class="sp">Герой призыва</b><select class="limited-choice">${HeroEconomy.events.filter(entry=>HeroEconomy.isOpen(entry)||entry===event).map(entry=>`<option value="${entry.hero}" ${entry===event?'selected':''}>${HMAP[entry.hero].name}</option>`).join('')}</select></label>
        <div class="row"><b class="sp">Гарант выбранного героя</b><strong>${pity} призывов</strong></div>
        <div class="bar"><i style="width:${clamp(S.eventPity/HeroEconomy.limitedGuarantee,0,1)*100}%"></i></div>
        <p class="mut">${summonRates(bn)}. Легенда или выше через ${Math.max(1,HeroEconomy.legendaryGuarantee-S.eventLegendPity)} призывов.</p>${featured.id!=='veira'&&active?'<button class="btn sm cyan eclipse-progress-link" type="button">Путь призыва и обмен</button>':''}</section>
        ${skipPullControl()}<div class="row summon-buttons"><button class="btn gold sp p1" ${active?'':'disabled'}>×1 · ${S.tickets>=1?ICON.svg('ticket','ri')+'1':ICON.svg('gem','ri')+'300'}</button>
        <button class="btn pink sp p10" ${active?'':'disabled'}>×10 · ${S.tickets>=10?ICON.svg('ticket','ri')+'10':ICON.svg('gem','ri')+'2800'}</button></div>`;
    }
    else{const isN=bn==='norm',cur=isN?'coin':'heart',have=isN?S.gold:S.hearts;const show=HEROES.filter(h=>isN?['SSR','SR','R'].includes(h.rar):['SR','R'].includes(h.rar));
      body=`<div class="gbanner ${bn}"><img src="${heroImg(show.find(h=>h.rar===(isN?'SSR':'SR')).id)}"><div class="gt"><span class="chip" style="background:${isN?'#3a8a5a':'#e0306a'}">${isN?'ВСЕГДА':'ДРУЗЬЯ'}</span><b>${B.sub}</b><small>${isN?'Копи героев для звёзд за золото':'Сердечки приходят от друзей каждый день'}</small></div><div class="rate">${summonRates(bn)}</div></div>
      <div class="card" style="margin-top:10px"><div class="row"><span class="sp">У тебя: ${ICON.svg(cur,'ri')} <b>${fmt(have)}</b></span></div><div class="mut" style="margin-top:4px">${isN?'Не тратит купоны и алмазы. Очки сигнала не даёт.':'+60 сердечек каждый день от друзей и гильдии.'}</div></div>
      ${skipPullControl()}<div class="row"><button class="btn sp p1 ${have>=B.cost1?'cyan':'gray'}">×1 · ${ICON.svg(cur,'ri')}${fmt(B.cost1)}</button><button class="btn sp p10 ${have>=B.cost10?'pink':'gray'}">×10 · ${ICON.svg(cur,'ri')}${fmt(B.cost10)}</button></div>
      <div class="card" style="margin-top:10px"><b>Герои баннера</b><div class="grid" style="margin-top:8px;grid-template-columns:repeat(5,1fr)">${show.map(h=>`<div class="hc ranked-card ${S.heroes[h.id]?'':'lock'}" data-r="${h.rar}">${collectionMini(h.id)}${HeroRank.badge(HeroRank.summoned)}</div>`).join('')}</div></div>`}
    o.innerHTML=`<div class="row" style="margin-bottom:10px"><button class="btn sm gray back">← Назад</button><span class="sp"></span><span class="chip">${ICON.svg('ticket','ri')} ${S.tickets}</span><span class="chip">${ICON.svg('gem','ri')} ${fmt(S.gems)}</span></div>${tabs}${body}${elems}
      ${bn==='prem'?`<div class="card" style="margin-top:10px"><b>UR-герои</b><div class="grid" style="margin-top:8px;grid-template-columns:repeat(5,1fr)">${HEROES.filter(h=>h.rar==='UR').map(h=>`<div class="hc ranked-card ${S.heroes[h.id]?'':'lock'}" data-r="UR">${collectionMini(h.id)}${HeroRank.badge(HeroRank.summoned)}</div>`).join('')}</div></div>`:''}`;
    $('.back',o).onclick=()=>{o.remove();refresh()};
    o.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{bn=x.dataset.b;SFX.click();render()});
    o.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>{S.sigEl=x.dataset.e==='any'?null:x.dataset.e;save();SFX.click();render()});
    const wb=$('.wish',o);if(wb)wb.onclick=()=>{const m=modal('Выберите желаемого UR',`<div class="grid" style="grid-template-columns:repeat(3,1fr)">${HEROES.filter(h=>h.rar==='UR').map(h=>`<div class="hc ranked-card" data-w="${h.id}" data-r="UR" ${S.wish===h.id?'data-picked="1"':''}>${collectionMini(h.id)}${HeroRank.badge(HeroRank.summoned)}<span class="lv">${h.name}</span></div>`).join('')}</div>`,[]);m.m.querySelectorAll('[data-w]').forEach(x=>x.onclick=()=>{S.wish=x.dataset.w;save();m.close();render()})};
    const sg=$('.sig',o);if(sg)sg.onclick=()=>{if(!S.sigEl){toast('Сначала выбери стихию-фокус ниже');return}signalPick(()=>render())};
    const featuredChoice=$('.limited-choice',o);
    if(featuredChoice)featuredChoice.onchange=()=>{S.limitedWish=featuredChoice.value;save();render()};
    const eclipseLink=$('.eclipse-progress-link',o);
    if(eclipseLink)eclipseLink.onclick=()=>{o.remove();EclipseEvent.open()};
    bindSkipPull(o);
    $('.p1',o).onclick=()=>doPull(1);$('.p10',o).onclick=()=>doPull(10);
  };
  const doPull=n=>{
    if($('.pull-ov'))return;
    const featured=HeroEconomy.featured(S.limitedWish);
    if(bn==='lim'&&!HeroEconomy.isOpen(featured)){toast('Событие завершено');render();return}
    if(bn==='norm'||bn==='fr'){const B=BANNERS[bn],c=n===1?B.cost1:B.cost10,k=bn==='norm'?'gold':'hearts';if((S[k]||0)<c){toast(bn==='norm'?'Не хватает золота':'Не хватает сердечек');return}S[k]-=c;
      const res=[];for(let i=0;i<n;i++)res.push(pullFromBanner(bn));quest('summon',n);addPxp(n*2);save();renderTop();pullAnim(res.map(heroPullCard),()=>render(),()=>doPull(n));return}
    if(bn==='prem'&&n===1&&S.daily.freeHero){S.daily.freeHero=false}
    else if(S.tickets>=n)S.tickets-=n;else{const c=n===1?300:2800;if(S.gems<c){toast('Не хватает алмазов');go('shop');o.remove();return}S.gems-=c}
    const res=[];const forceFirst=bn==='prem'&&n===10&&!S.firstTen;
    for(let i=0;i<n;i++)res.push(pullHero(forceFirst&&i===9&&!res.some(r=>r.rar==='UR'),bn,featured.hero));
    if(bn==='lim')EclipseEvent.record(featured.hero,n);
    if(bn==='prem'&&n===10)S.firstTen=true;
    if(bn==='prem')S.signal=(S.signal||0)+n*10;
    quest('summon',n);addPxp(n*5);save();pullAnim(res.map(heroPullCard),()=>{render();if(S.signal>=SIG_NEED&&S.sigEl)toast('Сигнал заполнен — выбери SSR!')},()=>doPull(n));
  };
  render();
}
function skipPullControl(){
  return `<label class="skip-pull-pref"><input type="checkbox" ${S.skipPullMotion?'checked':''}>Пропускать анимации</label>`;
}
function bindSkipPull(root){
  $('.skip-pull-pref input',root).onchange=event=>{S.skipPullMotion=event.currentTarget.checked;save()};
}
function pullAnim(cards,onDone,again){
  const best=['LIM','UR','SSR','SR','R'].map(r=>cards.find(c=>c.rar===r)).find(Boolean);
  const rare=['LIM','UR','SSR'].includes(best.rar);
  const color=RAR[best.rar].c;
  const immediate=S.skipPullMotion||settingsMotionOff();
  const recruit=['LIM','UR'].flatMap(rank=>cards.filter(card=>card.star&&card.isNew&&card.rar===rank))[0];
  const o=el('<section class="pull-ov" role="dialog" aria-modal="true" aria-label="Результат призыва"></section>');
  const source=document.activeElement;
  $('#app').appendChild(o);
  let opening,ending,closed=false;
  const done=()=>{onDone?.();renderTop();if(source?.isConnected)source.focus({preventScroll:true})};
  const clear=()=>{clearTimeout(opening);clearTimeout(ending)};
  function finish(next){
    if(closed)return;
    closed=true;clear();o.remove();next?.();
  }
  function result(){
    if(closed||!o.isConnected)return;
    clear();delete o.dataset.scene;
    o.innerHTML=`<div class="pull-results">
      <h1 class="title-neon">${cards[0].star?'Герои призваны':'Спрайты призваны'}</h1>
      ${recruit?`<article class="pull-recruit"><img src="${bigOrSmall(recruit.id)}" alt=""><div><small>Впервые в коллекции</small><strong>${recruit.name}</strong><button type="button" class="btn sm cyan recruit-open">Открыть героя</button></div></article>`:''}
      <div class="pull-cards ${cards.length===1?'one':''}">${cards.map(c=>`<div class="pc flip ${c.rar}${c.star?' rank-pull':''}">
        <div class="fr" style="background:${RAR[c.rar].g}">
        <img src="${c.img}" alt="">${c.isNew?'<span class="nw">Новый</span>':''}
        <b>${c.rar==='LIM'?'<span class="limited-name">✦ Лимитированная</span>':c.star?'':c.rar+'<br>'}${c.name}</b>${c.star?HeroRank.badge(c.star):''}
        ${c.star&&!c.isNew?'<small class="pull-shards">+10 осколков</small>':''}</div></div>`).join('')}</div></div>
      <footer class="pull-actions"><div class="row"><button class="btn gray ok">Готово</button>${again?`<button class="btn gold again">Ещё ×${cards.length}</button>`:''}</div></footer>`;
    $('.ok',o).onclick=()=>finish(done);
    if(recruit)$('.recruit-open',o).onclick=()=>finish(()=>{done();openHero(recruit.id)});
    if(again)$('button.again',o).onclick=()=>finish(again);
    $('.ok',o).focus({preventScroll:true});
  }
  o.addEventListener('keydown',event=>{
    if(event.key!=='Escape')return;
    event.preventDefault();
    if(o.dataset.scene)result();else finish(done);
  });
  if(immediate){result();return}
  o.dataset.scene=rare?'rare':'common';
  if(best.rar==='LIM')o.dataset.limited='true';
  const tavern=Boolean(cards[0].star);
  o.innerHTML=`<div class="pull-stage ${tavern?'tavern-cinematic':''}" style="--drop:${color}">${tavern?`<div class="tavern-room" aria-hidden="true"><div class="tavern-window"></div><div class="tavern-lamp left"></div><div class="tavern-lamp right"></div></div><div class="tavern-dust" aria-hidden="true">${Array.from({length:12},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div><div class="tavern-counter" aria-hidden="true"></div><div class="tavern-caption">Таверна странников</div>`:''}<div class="pull-relic" aria-hidden="true">${ICON.svg(tavern?'riftSpark':'nestSeal')}</div>
    ${best.rar==='LIM'?'<div class="scarlet-petals" aria-hidden="true">'+Array.from({length:9},(_,i)=>`<i style="--petal:${i};--row:${i%3}"></i>`).join('')+'</div>':''}</div>
    <button class="btn gray pull-skip">Пропустить анимацию</button>`;
  const stage=$('.pull-stage',o),skip=$('.pull-skip',o);
  skip.onclick=result;skip.focus({preventScroll:true});
  const preview=el(`<figure class="pull-preview"><img src="${best.img}" alt=""><figcaption><span class="rarity">${best.rar==='LIM'?'✦ Лимитированная':best.rar}</span><b>${best.name}</b></figcaption></figure>`);
  const image=$('img',preview);
  const imageReady=image.decode?.().catch(()=>{})||Promise.resolve();
  opening=setTimeout(async ()=>{
    await Promise.race([imageReady,new Promise(resolve=>setTimeout(resolve,180))]);
    if(closed||!o.dataset.scene)return;
    stage.appendChild(preview);stage.classList.add('is-open');
    rare?SFX.ur():SFX.click();
    ending=setTimeout(result,tavern?(rare?2700:1700):rare?1150:620);
  },tavern?(rare?1400:850):rare?930:240);
}

// ---------- SPRITES ----------
let spTab='list';
function pullSprite(){S.spritePity++;let r=Math.random(),rar=S.spritePity>=40?'UR':r<.04?'UR':r<.22?'SSR':'SR';if(rar==='UR')S.spritePity=0;const d=pick(SPRITES.filter(s=>s.rar===rar));let isNew=false;if(!S.sprites[d.id]){S.sprites[d.id]={star:1,shards:0};isNew=true}else S.sprites[d.id].shards+=10;return{id:d.id,rar,isNew}}
function scrSprites(sc){
  const w=el(`<div class="scroll"></div>`);sc.appendChild(w);
  const render=()=>{
    const a=S.activeSprite?SMAP[S.activeSprite]:null,as=a?S.sprites[a.id]:null;const coreCost={gold:Math.round(40000*Math.pow(S.core,1.6)),cores:2+S.core};
    w.innerHTML=`<div class="tabs">${[['list','Спрайты'],['summon','Гнездо'],['album','Альбом'],['core','Ядро']].map(([k,n])=>`<button data-t="${k}" class="${spTab===k?'on':''}">${n}</button>`).join('')}</div><div class="body"></div>`;
    w.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{spTab=b.dataset.t;render()});const B=$('.body',w);
    if(spTab==='list'){
      B.innerHTML=(a?`<div class="card" style="text-align:center;background:radial-gradient(circle at 50% 30%,color-mix(in srgb,${a.c2} 30%,#120a2a),#120a2a 70%)"><img src="${spImg(a.id)}" style="width:150px;filter:drop-shadow(0 0 14px ${a.c2});animation:float 3s infinite"><div style="font-size:20px;font-weight:900">${a.name}</div><div class="stars-big" style="font-size:16px">${stars(as.star)}</div>
        <div class="chips"><span class="chip" style="background:${RAR[a.rar].g}">${a.rar}</span><span class="chip">${a.role}</span><span class="chip">💠 Ядро ${S.core}</span></div><div class="mut">${a.desc}<br><span style="color:var(--cyan)">${a.bonus}</span><br>Сила навыка растёт со звёздами (+12% за звезду).</div>
        <div class="row" style="margin-top:8px"><span class="mut sp" style="text-align:left">Осколки ${as.shards}/${SPRITE_STAR_COST[as.star]||'MAX'}</span><button class="btn sm ${as.star<MAX_SPRITE_STAR&&as.shards>=SPRITE_STAR_COST[as.star]?'pink':'gray'} sstar">⭐ Звезда</button></div></div>`:'')+
        `<div class="h2">Коллекция ${Object.keys(S.sprites).length}/${SPRITES.length}</div><div class="splist">${SPRITES.map(s=>`<div class="spc ${S.sprites[s.id]?'':'lock'} ${S.activeSprite===s.id?'on':''}" data-s="${s.id}" style="--rc:${RAR[s.rar].c}"><img src="${spImg(s.id)}"><small>${S.sprites[s.id]?stars(S.sprites[s.id].star):s.rar}</small></div>`).join('')}</div><div class="mut" style="margin-top:6px">Нажмите на спрайта, чтобы взять его в бой. Он действует в конце каждого раунда.</div>`;
      const ss=$('.sstar',B);if(ss)ss.onclick=()=>{if(as.star>=MAX_SPRITE_STAR||as.shards<SPRITE_STAR_COST[as.star]){toast('Не хватает осколков');return}as.shards-=SPRITE_STAR_COST[as.star];as.star++;SFX.ur();refresh()};
      B.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{const id=x.dataset.s;if(!S.sprites[id]){modal(SMAP[id].name,`<div style="text-align:center"><img src="${spImg(id)}" style="width:120px"><div class="mut">${SMAP[id].desc}</div><div class="chip" style="display:inline-block;margin-top:6px">Получить: Призыв спрайтов</div></div>`);return}S.activeSprite=id;SFX.click();refresh()});
    }
    if(spTab==='summon'){
      B.innerHTML=`<div class="nest-banner">
        <img class="nest-companion" src="${spImg('mercury')}" alt="">
        <div class="nest-copy"><div class="nest-seal" aria-hidden="true">${ICON.svg('nestSeal')}</div><h1>Гнездо спрайтов</h1><p>Спутники атакуют, лечат и усиливают отряд в бою.</p></div></div>
      <div class="card nest-odds"><div class="row"><b class="sp">Гарант UR через ${40-S.spritePity}</b><span>${RES.cores.i} ${fmt(S.cores)}</span></div>
        <div class="bar"><i style="width:${S.spritePity/40*100}%"></i></div><small>UR 4% · SSR 18% · SR 78%</small></div>
      ${skipPullControl()}<div class="row"><button class="btn sp s1 ${S.daily.freeSprite?'gold':''}">${S.daily.freeSprite?'Бесплатно ×1':`×1 · ${S.cores>=1?RES.cores.i+'1':RES.gems.i+'200'}`}</button><button class="btn cyan sp s10">×10 · ${S.cores>=10?RES.cores.i+'10':RES.gems.i+'1800'}</button></div>`;
      const doS=n=>{if($('.pull-ov'))return;if(n===1&&S.daily.freeSprite)S.daily.freeSprite=false;else if(S.cores>=n)S.cores-=n;else{const c=n===1?200:1800;if(S.gems<c){toast('Не хватает алмазов');return}S.gems-=c}
        const res=[];for(let i=0;i<n;i++)res.push(pullSprite());quest('sprite',n);save();pullAnim(res.map(r=>({img:spImg(r.id),name:SMAP[r.id].name,rar:r.rar,isNew:r.isNew})),()=>refresh(),()=>doS(n))};
      bindSkipPull(B);
      $('.s1',B).onclick=()=>doS(1);$('.s10',B).onclick=()=>doS(10);
    }
    if(spTab==='album'){const ab=albumBonus();
      B.innerHTML=`<div class="card"><b>Бонус альбома всем героям</b><div class="row" style="margin-top:6px"><span class="chip">⚔ АТК +${(ab.atk*100).toFixed(0)}%</span><span class="chip">❤️ HP +${(ab.hp*100).toFixed(0)}%</span></div></div>`+
      ALBUMS.map(al=>{
        const {stars,rank,bonus}=spriteBond(al);
        const owned=stars.filter(Boolean).length;
        return `<article class="card sprite-bond" data-bond-ready="${Boolean(rank)}"><div class="row"><b class="sp">${al.n}</b><span>${owned} / ${al.ids.length}</span></div>
          <div class="sprite-bond-pair">${al.ids.map((id,index)=>`<div class="spc ${stars[index]?'':'lock'}" style="--rc:${RAR[SMAP[id].rar].c}">
            <img src="${spImg(id)}" alt=""><b>${SMAP[id].name}</b><small>${stars[index]?'★ '+stars[index]:'Не призван'}</small></div>`).join('')}</div>
          <p>${rank?`Активно · АТК +${Math.round(bonus.atk*100)}% · HP +${Math.round(bonus.hp*100)}%`:`За полный набор · АТК +${Math.round(al.b.atk*100)}% · HP +${Math.round(al.b.hp*100)}%`}</p>
          <small>${!rank?'Собери всех спрайтов связи':rank>=MAX_SPRITE_STAR?'Максимальный бонус':'Подними каждого спрайта до '+(rank+1)+'★, чтобы получить ещё +1% к АТК и HP'}</small></article>`;
      }).join('');
    }
    if(spTab==='core'){
      B.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:70px;filter:drop-shadow(0 0 20px var(--cyan));animation:float 3s infinite">💠</div><div class="title-neon" style="font-size:20px">Ядро синхронизации · ${S.core}</div>
      <div class="mut" style="margin:8px 0">Если ваше Ядро не ниже, чем у врага, навык спрайта получает дополнительный эффект («Ядро ▲»). У врагов кампании ядро растёт каждые 12 этапов.</div>
      <button class="btn gold up" style="width:100%">Улучшить · 🪙${fmt(coreCost.gold)} 🔷${coreCost.cores}</button></div>`;
      $('.up',B).onclick=()=>{if(S.gold<coreCost.gold||S.cores<coreCost.cores){toast('Не хватает ресурсов');return}S.gold-=coreCost.gold;S.cores-=coreCost.cores;S.core++;SFX.ur();refresh()};
    }
  };render();window.__rerender=render;
}

// ---------- SHOP ----------
let shopTab='packs';
const GOLD_OFFERS=[{gold:20000,cost:100},{gold:100000,cost:450},{gold:500000,cost:2000}];
function periodKey(tab){return tab==='day'?today():tab==='week'?weekKey():monthKey()}
function boughtCount(p){const k=p.id+'@'+periodKey(p.tab);return S.shop[k]||0}
function passReady(){const lv=Math.min(PASS_LEVELS,Math.floor(S.pass.xp/100));for(let i=1;i<=lv;i++){if(!S.pass.cf.includes(i))return true;if(S.pass.prem&&!S.pass.cp.includes(i))return true}return false}
const passF=i=>i%5===0?{tickets:5}:{gems:50+i*5},passP=i=>i%5===0?{tickets:15,urShard:5}:i%3===0?{cores:5}:{gems:150,gold:50000};
function scrShop(sc){
  const w=el(`<div class="scroll"></div>`);sc.appendChild(w);
  const render=()=>{
    w.innerHTML=`<div class="tabs">${[['market','Рынок'],['packs','Наборы'],['pass','Пропуск'],['fund','Фонд роста'],['gems','Алмазы'],['gold','Золото'],['vip','VIP']].map(([k,n])=>`<button data-t="${k}" class="${shopTab===k?'on':''}">${n}</button>`).join('')}</div>${['gold','market','vip'].includes(shopTab)?'':'<div class="shop-demo">Демо-лавка · тестовые покупки</div>'}<div class="shop-actions"></div><div class="body"></div>`;
    w.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{shopTab=b.dataset.t;w.scrollTop=0;render()});const B=$('.body',w);
    const actions=$('.shop-actions',w);
    function available(count,claim){
      actions.innerHTML=claimDock(count);
      $('.claim-all',actions).onclick=claim;
    }
    function finish(rewards){
      if(!rewards.length)return;
      showRewards(grantBatch(rewards));
      refresh();
    }
    if(shopTab==='market'){
      const goods=[
        {id:'gold',name:'Казна торговца',items:{gold:100000},price:120,limit:5,cat:'resources'},
        {id:'exp',name:'Знания древних',items:{exp:50000},price:100,limit:5,cat:'resources'},
        {id:'awk',name:'Кристаллы пробуждения',items:{awk:10},price:180,limit:3,cat:'growth'},
        {id:'cores',name:'Магические ядра',items:{cores:5},price:250,limit:3,cat:'growth'},
        {id:'tickets',name:'Свитки призыва',items:{tickets:5},price:600,limit:2,cat:'summon'},
        {id:'rift',name:'Ключи Разлома',items:{riftKeys:2},price:150,limit:2,cat:'resources'},
        {id:'shards',name:'Осколки UR',items:{urShard:5},price:900,limit:1,cat:'growth'}
      ];
      const key=g=>'market:'+g.id+'@'+today(),left=g=>Math.max(0,g.limit-(S.shop[key(g)]||0));
      B.innerHTML=`<div class="card market-banner"><small>✦ ЕЖЕДНЕВНЫЙ АССОРТИМЕНТ ✦</small><h2>Лавка странников</h2><p>Редкие товары за алмазы · обновление каждый день</p></div><div class="market-filters service-tabs">${[['all','Все'],['resources','Ресурсы'],['growth','Развитие'],['summon','Призыв']].map(([k,n])=>`<button data-market-filter="${k}">${n}</button>`).join('')}</div><div class="market-grid">${goods.map(g=>`<article class="card market-item" data-market-cat="${g.cat}"><small>В наличии: ${left(g)}/${g.limit}</small><div class="market-loot">${Object.entries(g.items).map(([k,v])=>`<div class="market-resource">${k==='riftKeys'?ICON.svg('riftKey','market-art'):`<img class="market-art" src="art/icons/${({gold:'res_credits_big.png',exp:'res_exp.png',awk:'res_awaken.png',cores:'res_core.png',tickets:'res_ticket_premium.png',urShard:'res_ur_shard.png'})[k]}" alt="">`}<strong>${fmt(v)}</strong></div>`).join('')}</div><b>${g.name}</b><button class="btn gold sm" data-market-buy="${g.id}" ${left(g)?'':'disabled'}>${left(g)?'<img class="market-currency" src="art/icons/res_gems.png" alt="Алмазы"> '+fmt(g.price):'Раскуплено'}</button></article>`).join('')}</div>`;
      B.querySelectorAll('[data-market-filter]').forEach(btn=>btn.onclick=()=>{B.querySelectorAll('[data-market-cat]').forEach(card=>card.hidden=btn.dataset.marketFilter!=='all'&&card.dataset.marketCat!==btn.dataset.marketFilter);B.querySelectorAll('[data-market-filter]').forEach(x=>x.classList.toggle('on',x===btn))});
      B.querySelectorAll('[data-market-buy]').forEach(btn=>btn.onclick=()=>{const g=goods.find(x=>x.id===btn.dataset.marketBuy),day=today();if(!g||!left(g))return;modal(g.name,itemsText(g.items)+'<p>Стоимость: 💎 '+fmt(g.price)+'</p>',[{t:'Отмена',c:'gray'},{t:'Купить',c:'gold',fn:()=>{if(today()!==day||!left(g)){toast('Ассортимент изменился');render();return}if(S.gems<g.price){toast('Не хватает алмазов');return}S.gems-=g.price;S.shop[key(g)]=(S.shop[key(g)]||0)+1;finish([g.items])}}])});
    }
    if(shopTab==='packs'){
      B.innerHTML=[['day','Ежедневные'],['week','Еженедельные'],['month','Ежемесячные']].map(([t,n])=>`<div class="h2">${n}</div>`+SHOP.packs.filter(p=>p.tab===t).map(p=>{const b=boughtCount(p),left=p.lim-b;return`<div class="pack"><div class="pk-ic">${ICON.svg(p.p?'gift':'free')}</div><div class="sp"><b>${p.n}</b><div class="mut">Осталось: ${left}/${p.lim}</div><div class="its">${itemsText(p.it)}</div></div><button class="btn sm ${left>0?(p.p?'gold':'cyan'):'gray'}" data-p="${p.id}">${left>0?(p.p?p.p+' ₽':'Взять'):'✔'}</button></div>`}).join('')).join('');
      const free=()=>SHOP.packs.filter(p=>!p.p&&boughtCount(p)<p.lim);
      function collectFree(p){
        if(p.p||boughtCount(p)>=p.lim)return null;
        const key=p.id+'@'+periodKey(p.tab);
        S.shop[key]=(S.shop[key]||0)+1;
        return p.it;
      }
      available(free().length,()=>finish(free().map(collectFree).filter(Boolean)));
      B.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{
        const p=SHOP.packs.find(q=>q.id===x.dataset.p);
        if(boughtCount(p)>=p.lim)return;
        if(!p.p){const reward=collectFree(p);if(reward)finish([reward]);return}
        testBuy(p.p,p.n,()=>{const k=p.id+'@'+periodKey(p.tab);S.shop[k]=(S.shop[k]||0)+1;finish([p.it])});
      });
    }
    if(shopTab==='pass'){const lv=Math.min(PASS_LEVELS,Math.floor(S.pass.xp/100));
      B.innerHTML=`<div class="card" style="background:linear-gradient(120deg,#ff3d8a,#7a2aff);"><div class="row"><div class="sp"><b style="font-size:18px">Сезонный пропуск</b><div style="font-size:12px">Уровень ${lv}/${PASS_LEVELS} · XP из ежедневных заданий</div></div>${S.pass.prem?'<span class="chip">ПРЕМИУМ ✔</span>':'<button class="btn gold sm buy">599 ₽</button>'}</div><div class="bar" style="margin-top:8px"><i style="width:${(S.pass.xp%100)}%"></i></div></div>
      <div class="passrow"><span></span><b style="text-align:center">Бесплатно</b><b style="text-align:center;color:var(--gold)">Премиум</b></div>`+
      [...Array(PASS_LEVELS)].map((_,j)=>{const i=j+1;const f=S.pass.cf.includes(i),p=S.pass.cp.includes(i);return`<div class="passrow"><span class="lv">${i}</span><div class="pcell ${f?'got':i<=lv?'ok':''}" data-f="${i}">${itemsText(passF(i))}</div><div class="pcell ${p?'got':!S.pass.prem?'lock':i<=lv?'ok':''}" data-pp="${i}">${itemsText(passP(i))}</div></div>`}).join('');
      const routes=el('<button class="btn sm gray pass-routes">Маршруты · Кампания, Арена, Разлом</button>');
      routes.onclick=openRiftTracks;$('div.card',B).after(routes);
      const bb=$('.buy',B);if(bb)bb.onclick=()=>testBuy(599,'Премиум-пропуск',()=>{S.pass.prem=true;refresh()});
      const readyPass=(i,premium)=>i<=lv&&(!premium||S.pass.prem)&&!(premium?S.pass.cp:S.pass.cf).includes(i);
      const availablePass=()=>Array.from({length:lv},(_,i)=>i+1).flatMap(i=>[false,true].filter(p=>readyPass(i,p)).map(p=>[i,p]));
      function claimPass(rows){
        const rewards=[];
        for(const [i,premium] of rows){
          if(!readyPass(i,premium))continue;
          (premium?S.pass.cp:S.pass.cf).push(i);
          rewards.push(premium?passP(i):passF(i));
        }
        finish(rewards);
      }
      available(availablePass().length,()=>claimPass(availablePass()));
      B.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>claimPass([[+x.dataset.f,false]]));
      B.querySelectorAll('[data-pp]').forEach(x=>x.onclick=()=>claimPass([[+x.dataset.pp,true]]));
    }
    if(shopTab==='fund'){const ms=[5,10,15,20,30,40,50,60,80,100];
      B.innerHTML=`<div class="card" style="background:linear-gradient(120deg,#ffb020,#ff3d8a)"><b style="font-size:18px;color:#2a0a00">Фонд роста</b><div style="color:#2a0a00;font-weight:700">Проходите кампанию — получайте до 15 000 💎 (кэшбэк ×30)</div>${S.fund.bought?'<span class="chip">Куплено ✔</span>':'<button class="btn sm buy" style="margin-top:6px">1490 ₽</button>'}</div>`+
      ms.map(m=>{const ok=S.stage>m,got=S.fund.cl.includes(m);return`<div class="li"><div class="ic">🏁</div><div class="tx"><b>Этап ${stageName(m)}</b><small>${ok?'Пройден':'Не пройден'}</small></div><b style="color:var(--gold)">💎 1500</b><button class="btn sm ${got?'gray':ok&&S.fund.bought?'gold':'gray'}" data-m="${m}">${got?'✔':'Взять'}</button></div>`}).join('');
      const bb=$('.buy',B);if(bb)bb.onclick=()=>testBuy(1490,'Фонд роста',()=>{S.fund.bought=true;refresh()});
      const readyFund=()=>ms.filter(m=>S.fund.bought&&S.stage>m&&!S.fund.cl.includes(m));
      function claimFund(levels){
        if(!levels.length)return;
        S.fund.cl.push(...levels);
        finish([{gems:1500*levels.length}]);
      }
      available(readyFund().length,()=>claimFund(readyFund()));
      B.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>claimFund(readyFund().filter(m=>m===+x.dataset.m)));
    }
    if(shopTab==='gems'){
      B.innerHTML=`<div class="grid" style="grid-template-columns:repeat(3,1fr)">${SHOP.gems.map((g,i)=>{const first=!S.shop['gem'+i];return`<div class="card" style="text-align:center;padding:8px;position:relative" data-g="${i}">${first?'<span class="chip" style="position:absolute;top:4px;left:4px;background:var(--pink);font-size:9px">×2</span>':''}<img src="art/icons/${i<2?'res_gems':i<4?'res_gems_pack':'res_gems_chest'}.png" alt="" style="width:${52+i*6}px;height:${52+i*6}px;object-fit:contain;display:block;margin:4px auto"><b>${fmt(g.g)}</b>${first?`<div style="font-size:10px;color:var(--ok)">+${g.g} бонус</div>`:''}<button class="btn gold sm" style="width:100%;margin-top:4px">${g.p} ₽</button></div>`}).join('')}</div><div class="mut">Первая покупка каждого пакета — двойные алмазы.</div>`;
      B.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{const i=+x.dataset.g,g=SHOP.gems[i];testBuy(g.p,g.g+' алмазов',()=>{const first=!S.shop['gem'+i];S.shop['gem'+i]=1;showRewards(grant({gems:first?g.g*2:g.g}));refresh()})});
    }
    if(shopTab==='gold'){
      B.innerHTML=`<section class="card gold-exchange"><div class="row"><span class="exchange-icon">${ICON.svg('coin')}</span><div class="sp"><h1>Обмен на золото</h1><p>Баланс: ${RES.gems.i} ${fmt(S.gems)}</p></div></div></section>`+
        GOLD_OFFERS.map(({gold,cost},i)=>`<div class="li exchange-offer"><div class="tx"><b>${RES.gold.i} ${gold.toLocaleString('ru-RU')}</b><small>Золото</small></div><button class="btn sm gold" data-gold="${i}" aria-label="Обменять ${cost} алмазов на ${gold} золота" ${S.gems<cost?'disabled':''}>${RES.gems.i} ${cost}</button></div>`).join('');
      B.querySelectorAll('[data-gold]').forEach(button=>button.onclick=()=>{
        const {gold,cost}=GOLD_OFFERS[+button.dataset.gold];
        modal('Обмен на золото',`<p class="exchange-confirm">Потратить ${RES.gems.i} <b>${cost}</b> и получить ${RES.gold.i} <b>${gold.toLocaleString('ru-RU')}</b>?</p>`,
          [{t:'Отмена',c:'gray'},{t:'Обменять',c:'gold',fn:close=>{
            if(S.gems<cost){toast('Не хватает алмазов');return}
            S.gems-=cost;
            close();
            finish([{gold}]);
            return false;
          }}]);
      });
    }
    if(shopTab==='vip'){const v=vipLevel(),t=VIP_THRESHOLDS,price=vipGemPrice();
      B.innerHTML=`<div class="card" style="text-align:center;background:linear-gradient(145deg,#342043,#62405b);border:1px solid #e4ba79;color:#ffe6b5"><div style="font-size:34px;font-weight:900">✦ VIP ${v} ✦</div><div>${v<9?`Опыт: ${fmt(vipXP())} / ${fmt(t[v+1])}`:'Максимальный уровень'}</div>${v<9?`<div class="bar" style="margin:10px 0"><i style="width:${100*(vipXP()-t[v])/(t[v+1]-t[v])}%"></i></div><button class="btn gold vip-buy">VIP ${v+1} · 💎 ${fmt(price)}</button>`:''}<p class="mut">Получайте VIP-опыт за ежедневные задания или повышайте уровень за алмазы.</p></div>`+
      t.slice(1).map((x,i)=>`<div class="li" style="${v>=i+1?'border-color:var(--gold)':''}"><div class="ic">✦</div><div class="tx"><b>VIP ${i+1}</b><small>АФК-доход +${(i+1)*5}%</small></div>${v>=i+1?'✔':`<span class="mut">${fmt(x)} XP</span>`}</div>`).join('');
      const buy=$('.vip-buy',B);if(buy)buy.onclick=()=>modal('Повышение VIP',`Перейти на VIP ${v+1} за ${fmt(price)} алмазов?`,[{t:'Отмена',c:'gray'},{t:'Повысить',c:'gold',fn:()=>{if(vipLevel()!==v||vipGemPrice()!==price){toast('Цена изменилась');render();return}if(S.gems<price){toast('Не хватает алмазов');return}S.gems-=price;S.vipEarned=(Number(S.vipEarned)||0)+t[v+1]-vipXP();save();render();renderTop()}}]);

    }
  };render();window.__rerender=render;
}

// ---------- QUESTS / LOGIN / ASSISTANT ----------
const QUESTS=[{k:'win',n:'Победить в 3 боях',need:3,pts:20},{k:'summon',n:'Призвать героя',need:1,pts:20},{k:'afk',n:'Собрать АФК-награды',need:1,pts:10},{k:'lvl',n:'Повысить уровень героя 3 раза',need:3,pts:20},{k:'arena',n:'2 боя на арене',need:2,pts:20},{k:'sprite',n:'Призвать спрайта',need:1,pts:10},{k:'rift',n:'Пройти этаж Разлома',need:1,pts:20},{k:'guild',n:'Атаковать босса гильдии',need:1,pts:20}];
const QCHEST=[{p:20,it:{gems:100}},{p:50,it:{tickets:3,riftKeys:1}},{p:80,it:{gold:100000,cores:2}},{p:120,it:{tickets:5,gems:200,riftKeys:2}},{p:160,it:{urShard:5,cores:5}}];
function questReady(){return QUESTS.some(q=>(S.daily.q[q.k]||0)>=q.need&&!S.daily.cl.includes(q.k))||QCHEST.some((c,i)=>S.daily.pts>=c.p&&!S.daily.chests.includes(i))}
function claimQuests(){const lines=[];QUESTS.forEach(q=>{if((S.daily.q[q.k]||0)>=q.need&&!S.daily.cl.includes(q.k)){S.daily.cl.push(q.k);S.daily.pts+=q.pts;S.pass.xp+=q.pts;S.vipEarned=(Number(S.vipEarned)||0)+Math.max(1,Math.floor(q.pts/10));lines.push({k:'pxp',v:q.pts})}});QCHEST.forEach((c,i)=>{if(S.daily.pts>=c.p&&!S.daily.chests.includes(i)){S.daily.chests.push(i);lines.push(...grant(c.it))}});save();return lines}
function openQuests(){
  const body=()=>`<div class="card"><div class="row"><b class="sp">Активность: ${S.daily.pts}</b><span class="mut">+XP пропуска</span></div><div class="bar" style="margin:6px 0"><i style="width:${Math.min(100,S.daily.pts/160*100)}%"></i></div><div class="row" style="justify-content:space-between">${QCHEST.map((c,i)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;${S.daily.chests.includes(i)?'opacity:.35':S.daily.pts>=c.p?'filter:drop-shadow(0 0 8px gold);animation:pulse 1s ease-in-out infinite alternate':'filter:saturate(.35) brightness(.8)'}"><span style="width:46px;height:46px;background:url(art/icons/chests.webp) -${(i+1)*46}px 0/${46*6}px 46px"></span><small style="font-size:10px;font-weight:800">${c.p}</small></span>`).join('')}</div></div>`+
    '<nav class="service-tabs"><button class="quest-achv">Достижения</button><button class="quest-pass">Пропуск</button></nav>'+QUESTS.map(q=>{const v=Math.min(q.need,S.daily.q[q.k]||0),done=S.daily.cl.includes(q.k);return`<div class="li"><div class="tx"><b>${q.n}</b><small>${v}/${q.need} · +${q.pts} активности</small></div>${done?'✔':v>=q.need?'<span style="color:var(--ok);font-weight:900">Готово</span>':`<button class="btn sm gray" data-quest-route="${q.k}">Перейти</button>`}</div>`}).join('');
  ensureDaily();
  const view=modal('Ежедневные задания',body(),[{t:'Закрыть',c:'gray'},{t:'Забрать всё',c:'gold',fn:()=>{const l=claimQuests();if(l.length)showRewards(l);else toast('Пока нечего забирать');refresh()}}]);
  $('.quest-achv',view.m).onclick=()=>{view.close();openRiftAchievements()};
  $('.quest-pass',view.m).onclick=()=>{view.close();shopTab='pass';go('shop')};
  const routes={win:()=>go('battle'),summon:()=>openSummon(),afk:()=>go('camp'),lvl:()=>go('heroes'),arena:openArena,sprite:()=>{spTab='summon';go('sprites')},rift:openRift,guild:openGuild};
  view.m.querySelectorAll('[data-quest-route]').forEach(button=>button.onclick=()=>{view.close();routes[button.dataset.questRoute]()});
}
const LOGIN=[{tickets:30},{gems:300},{cores:10},{tickets:50},{gold:500000},{urShard:30},{tickets:100,gems:1000}];
function openLogin(){
  const d=S.login.day;
  modal('7 дней входа',`<div class="cal">${LOGIN.map((it,i)=>`<div class="${i+1===d&&S.login.pending?'on':''} ${i+1<d||(i+1===d&&!S.login.pending)?'got':''}"><span>${(RES[Object.keys(it)[0]]||{}).i}</span>День ${i+1}<br><b>${fmt(Object.values(it)[0])}</b></div>`).join('')}</div><div class="mut" style="margin-top:8px;text-align:center">Заходите каждый день — на 7-й день 100 билетов!</div>`,
  [{t:S.login.pending?'Забрать':'Завтра',c:S.login.pending?'gold':'gray',fn:()=>{if(!S.login.pending)return;S.login.pending=false;showRewards(grant(LOGIN[d-1]));refresh()}}]);
}
function openAssistant(){
  const tasks=[['АФК-награды',afkPending().mins>=1],['Бесплатный призыв героя',S.daily.freeHero],['Бесплатный призыв спрайта',S.daily.freeSprite],['Бесплатные наборы',SHOP.packs.some(p=>!p.p&&boughtCount(p)<p.lim)],['Быстрые рейды',S.daily.raids>0],['Награда за вход',S.login.pending],['Ежедневные задания',questReady()]];
  modal('✨ Ассистент',`<div class="mut" style="text-align:center;margin-bottom:8px">Соберу все ежедневные бесплатности одной кнопкой</div>${tasks.map(([n,ok])=>`<div class="li"><div class="tx"><b>${n}</b></div>${ok?'<span style="color:var(--ok);font-weight:900">Доступно</span>':'<span class="mut">—</span>'}</div>`).join('')}`,
  [{t:'Закрыть',c:'gray'},{t:'Выполнить всё',c:'gold',fn:()=>{
    const all={};const add=ls=>ls.forEach(l=>all[l.k]=(all[l.k]||0)+l.v);
    const a=afkPending();if(a.mins>=1){S.afkT=Date.now();add(grant({gold:a.gold,exp:a.exp,gems:a.gems}));const gear=[];for(let i=0;i<a.gear;i++)gear.push(rollGear(S.stage));if(gear.length){grant({gear});add([{k:'gear',v:gear.length}])}quest('afk')}
    while(S.daily.raids>0)add(claimRiftRelay('free'));
    const newOnes=[];if(S.daily.freeHero){S.daily.freeHero=false;const r=pullHero();quest('summon');newOnes.push(HMAP[r.id].name+' ('+r.rar+')')}
    if(S.daily.freeSprite){S.daily.freeSprite=false;const r=pullSprite();quest('sprite');newOnes.push(SMAP[r.id].name+' ('+r.rar+')')}
    SHOP.packs.filter(p=>!p.p&&boughtCount(p)<p.lim).forEach(p=>{const k=p.id+'@'+periodKey(p.tab);S.shop[k]=(S.shop[k]||0)+1;add(grant(p.it))});
    if(S.login.pending){S.login.pending=false;add(grant(LOGIN[S.login.day-1]))}
    add(claimQuests());S.daily.assist=true;save();
    const lines=Object.entries(all).map(([k,v])=>({k,v}));
    modal('Ассистент: готово!',rwHtml(lines)+(newOnes.length?`<div class="mut" style="text-align:center;margin-top:8px">Призвано: ${newOnes.join(', ')}</div>`:''));SFX.gacha();refresh();
  }}]);
}

// ---------- RIFT ----------
function riftFloorEnemies(f,wave=1){
  const p=Math.max(2000,teamPower()),mult=.40+f*.045+wave*.025;
  if(wave===6&&(f===5||f===10)){
    const lvl=Math.max(1,Math.round(Math.pow(p/400,.62))),b=monsterUnit(lvl+f,true,null);
    b.name=f===10?'Страж Разлома':'Тень Разлома';
    b.st.hp=Math.round(p*mult*.65);b.st.atk=Math.round(p*mult*.009);b.st.def=Math.round(b.st.def);
    return [b,...[0,1].map(()=>monsterUnit(lvl,false))];
  }
  return botTeam(p*mult).map(u=>Object.assign(u,{name:'Тень '+u.name}));
}
const newRift=()=>({date:today(),floor:1,wave:1,hp:{},buffs:{},dead:false,done:false});
function finishRiftFloor(R,f,result,wave=R.wave||1){
  if(R.floor!==f||(R.wave||1)!==wave||R.done||R.pending)return [];
  if(!result.win){
    R.done=true;R.dead=true;S.riftBest=Math.max(S.riftBest,f-1);
    return grant({gems:20*(f-1),cores:Math.floor((f-1)/2)});
  }
  Object.assign(R.hp,result.hpFrac);
  if(wave<6){R.wave=wave+1;save();return []}
  R.wave=1;
  S.riftBest=Math.max(S.riftBest,f);
  if(f===10)R.done=true;
  else{
    const pool=[...RIFT_BUFFS];
    R.pending=Array.from({length:3},()=>pool.splice(ri(0,pool.length-1),1)[0].id);
    R.floor++;
  }
  ensureDaily();
  S.daily.q.rift=(S.daily.q.rift||0)+1;
  const items={gems:40+f*15,gold:5000*f,awk:2+Math.floor(f/2)+(f===10?15:0)};
  items['rs'+Math.floor(Math.random()*Math.min(6,1+Math.floor(f/2)))]=3+f;
  if(f%3===0)items['imp'+Math.min(5,Math.floor(f/3))]=1;
  if(f===5)items.tickets=5;
  if(f===10)Object.assign(items,{tickets:15,cores:10,urShard:10});
  return grant(items);
}
function openRift(){
  if(modeLock('rift'))return;if(!teamCheck())return;
  if(!S.rift||S.rift.date!==today()){S.rift=newRift();save()}
  const o=el('<section class="gacha reward-screen rift-screen"></section>');$('#app').appendChild(o);
  const render=()=>{const R=S.rift;const team=S.team.filter(Boolean);
    o.innerHTML=`<header class="reward-top row"><button class="btn sm gray back">← Назад</button><span class="sp"></span><span class="chip">Рекорд: ${S.riftBest}</span></header>
    <div class="reward-body">
    <div class="rift-intro"><img class="rift-emblem-art" src="art/icons/crest/rift-portal.webp" alt="">
      <h1>Неоновый Разлом</h1><p>10 этажей · 6 боёв на каждом · усиления после этажа<br>Здоровье отряда между боями не восстанавливается</p>
    </div>
    <div class="card" style="margin-top:10px"><div class="row" style="flex-wrap:wrap;gap:4px">${[...Array(10)].map((_,i)=>`<span class="chip" style="${i+1<R.floor?'opacity:.4':''}${i+1===R.floor?';background:var(--pink)':''}">${i+1===5||i+1===10?'👹':''}${i+1}</span>`).join('')}</div></div>
    <div class="card rift-journey"><div class="rift-journey-title"><b>Этаж ${Math.min(R.floor,10)}</b><small>Испытание ${R.wave||1} из 6</small></div><div class="rift-wave-track">${Array.from({length:6},(_,i)=>`<span class="rift-wave ${R.done&&!R.dead||i+1<(R.wave||1)?'cleared':i+1===(R.wave||1)?'current':''}" aria-label="Бой ${i+1}"><i>${i===5&&(R.floor===5||R.floor===10)?'✦':'◇'}</i><b>${i+1}</b></span>`).join('')}</div></div><div class="card"><b>Отряд</b>${team.map(id=>{const f=R.hp[id]??1;return`<div class="row" style="margin-top:6px"><img src="${heroImg(id)}" style="width:30px"><div class="sp bar"><i style="width:${f*100}%;background:${f>0?'var(--ok)':'#555'}"></i></div><span class="mut">${Math.round(f*100)}%</span></div>`}).join('')}</div>
    <div class="card"><b>Усиления</b><div class="chips rift-active-buffs">${Object.entries(R.buffs).flatMap(([k,n])=>{const b=RIFT_BUFFS.find(x=>x.id===k);return b?[`<span class="chip">${riftBuffIcon(k)} ${b.n}${n>1?' ×'+n:''}</span>`]:[]}).join('')||'<span class="mut">Пока нет</span>'}</div></div>
    </div><footer class="claim-dock">${R.done?`<div class="rift-done"><b style="color:var(--gold)">Разлом закрыт на сегодня!</b><div class="mut">${R.dead?'Отряд пал на этаже '+R.floor:'Все 10 этажей пройдены!'} Новый Разлом — завтра.</div><button class="btn sm pink reset" style="margin-top:6px">Перезапуск · 💎200</button></div>`:`<button class="btn pink go rift-enter" style="width:100%;padding:14px">${R.pending?'Выбрать усиление':'Этаж '+R.floor+' · Бой '+(R.wave||1)+'/6'}</button>`}</footer>`;
    $('.back',o).onclick=()=>{o.remove();refresh()};
    const rs=$('.reset',o);if(rs)rs.onclick=()=>{if(S.gems<200){toast('Не хватает алмазов');return}S.gems-=200;S.rift=newRift();save();render()};
    const gb=$('.go',o);
    if(gb)gb.onclick=async()=>{
      if(R.pending){chooseBuff(R,render);return}
      if(gb.disabled)return;
      gb.disabled=true;
      const f=R.floor,wave=R.wave||1;
      const ally=S.team.filter(id=>id&&(R.hp[id]??1)>0).map(id=>({...heroUnitOf(id),hpFrac:R.hp[id]??1}));
      if(!ally.length){R.done=true;R.dead=true;save();render();return}
      o.style.display='none';
      try{
        await Battle.run({title:`Разлом · Этаж ${f} · Бой ${wave}/6`,ally,enemy:riftFloorEnemies(f,wave),allySprite:allySprite(),
          bg:'rift_battle',bgOpt:{floor:f,rifts:1+Math.floor(f/3)},buffs:R.buffs,onResult:r=>finishRiftFloor(R,f,r,wave)});
      }finally{
        o.style.display='';
        render();renderTop();
      }
      if(R.pending)chooseBuff(R,render);
    };
  };
  render();
}
function chooseBuff(R,after){
  if(!R.pending||$('.rift-choice'))return;
  const opts=R.pending.map(id=>RIFT_BUFFS.find(b=>b.id===id)).filter(Boolean);
  if(!opts.length){delete R.pending;save();after();return}
  const m=modal('Выбери усиление',`<p class="rift-choice-intro">Этаж ${R.floor} · Выбери один из трёх вариантов</p>
    <div class="buffs rift-choice">${opts.map(b=>`<button type="button" class="buff" data-b="${b.id}">
      <span class="rift-buff-tile">${riftBuffIcon(b.id)}</span><span class="rift-buff-label"><b>${b.n}</b><small>${b.d}</small></span>
      <span class="rift-buff-arrow" aria-hidden="true">›</span></button>`).join('')}</div>`,[],{dismiss:false,className:'rift-choice-modal'});
  $('.buff',m.m).focus({preventScroll:true});
  m.m.querySelectorAll('[data-b]').forEach(button=>button.onclick=()=>{
    const id=button.dataset.b;
    if(!R.pending?.includes(id))return;
    delete R.pending;
    if(id==='heal')S.team.filter(Boolean).forEach(h=>{if((R.hp[h]??1)>0)R.hp[h]=Math.min(1,(R.hp[h]??1)+.4)});
    else if(id==='revive')S.team.filter(Boolean).forEach(h=>{if((R.hp[h]??1)<=0)R.hp[h]=.5});
    else R.buffs[id]=(R.buffs[id]||0)+1;
    SFX.ur();save();m.close();after();
  });
}

// ---------- ARENA ----------
function arenaSquad(entries){
  const seen=new Set();
  return (Array.isArray(entries)?entries:[]).slice(0,5).flatMap(entry=>{
    const id=entry?.id;
    if(!Object.hasOwn(HMAP,id)||seen.has(id))return [];
    seen.add(id);
    const star=Number.isInteger(entry.star)?clamp(entry.star,HeroRank.starter,HeroRank.max):HeroRank.starter;
    const lvl=Number.isInteger(entry.lvl)?clamp(entry.lvl,1,HeroRank.levelCap(star)):1;
    const gear=Object.fromEntries(GEAR_SLOTS.flatMap(({k,st})=>{
      const tier=entry.gear?.[k];
      return Number.isInteger(tier)&&tier>=0&&tier<GEAR_VAL[st].length?[[k,tier]]:[];
    }));
    return [heroUnitOf(id,{lvl,star,gear})];
  });
}
function openArena(){
  if(modeLock('arena')||!teamCheck())return;
  const o=el('<section class="gacha arena-screen"></section>');$('#app').appendChild(o);
  const signedIn=NeonAccounts.active?.kind==='cloud';
  let opponents=[],leaders=[],loading=false,busy=false,error='';
  function render(){
    o.innerHTML=`<div class="row" style="margin-bottom:10px"><button class="btn sm gray back">← Назад</button><span class="sp"></span><span class="chip">Попыток: ${S.daily.arena}/5</span></div>
    <div class="arena-heading">${ICON.svg('trophy')}<div class="title-neon">Арена Неона</div><p>Ваш рейтинг · <b>${S.arena.pts}</b></p></div>
    <div class="row arena-subhead"><div class="h2 sp">Соперники</div>${signedIn?`<button class="btn sm cyan rf" ${loading||busy?'disabled':''}>${ICON.svg('refresh','ri')} Обновить</button>`:''}</div>
    ${!signedIn?'<div class="card">Войдите в облачный аккаунт, чтобы сразиться с отрядами игроков.</div>':loading?'<div class="card" role="status">Загружаем игроков…</div>':error?`<div class="card" role="status">${safeText(error)}</div>`:opponents.length?opponents.map((op,i)=>`<div class="li arena-player"><div class="tx"><button type="button" class="btn sm gray" data-public-name="${safeText(op.nickname)}">${safeText(op.nickname)}</button><small>Рейтинг ${op.rating} · ${ICON.svg('sword','ri')} ${fmt(op.power)}</small><div class="enemies">${op.team.map(u=>`<img src="${heroImg(u.hid)}" alt="${safeText(u.name)}">`).join('')}</div></div><button class="btn sm gold" data-o="${i}" ${busy||!S.daily.arena?'disabled':''}>Бой</button></div>`).join(''):'<div class="card">Пока нет соперников с сохранённым отрядом.</div>'}
    ${leaders.length?`<div class="h2">Рейтинг игроков</div>${leaders.map((x,i)=>`<div class="li"><b class="arena-place">${i+1}</b><div class="tx"><button type="button" class="btn sm gray" data-public-name="${safeText(x.nickname)}">${safeText(x.nickname)}${x.me?' (вы)':''}</button></div><span class="arena-score">${x.rating}</span></div>`).join('')}`:''}`;
    $('.back',o).onclick=()=>{o.remove();refresh()};
    const refreshButton=$('.rf',o);
    if(refreshButton)refreshButton.onclick=loadPlayers;
    o.querySelectorAll('[data-public-name]').forEach(btn=>btn.onclick=()=>openPublicPlayer(btn.dataset.publicName));
    o.querySelectorAll('[data-o]').forEach(button=>button.onclick=()=>fight(opponents[Number(button.dataset.o)]));
  }
  async function loadPlayers(){
    if(loading||busy||!signedIn)return;
    loading=true;error='';render();
    try{
      const data=await NeonAccounts.readArena();
      opponents=(data?.opponents||[]).map(op=>{
        const team=arenaSquad(op.team);
        return {...op,team,power:team.reduce((sum,u)=>sum+powerOf(u.st),0)};
      }).filter(op=>op.team.length).slice(0,5);
      leaders=data?.leaders||[];
    }catch(e){opponents=[];leaders=[];error=e.message}
    finally{loading=false;if(o.isConnected)render()}
  }
  async function fight(op){
    if(!op||busy||loading||!o.isConnected)return;
    ensureDaily();
    if(!S.daily.arena){render();return}
    busy=true;S.daily.arena--;save();o.style.display='none';
    try{
      await Battle.run({title:`Арена · ${op.nickname}`,ally:playerTeamUnits(),enemy:op.team,allySprite:allySprite(),bg:'arena',bgOpt:{rifts:2},
        onResult:r=>{
          if(r.win){S.arena.pts+=18;S.arena.wins++}
          else S.arena.pts=Math.max(0,S.arena.pts-10);
          ensureDaily();
          S.daily.q.arena=(S.daily.q.arena||0)+1;
          const rewards=grant(r.win?{gems:50,gold:20000}:{});
          save();return rewards;
        }});
    }finally{
      busy=false;
      if(o.isConnected){o.style.display='';renderTop();loadPlayers()}
    }
  }
  render();if(signedIn)loadPlayers();
}

// ---------- GUILD ----------
function openClanForm(commit,clan){
  const initial=ClanDesign.normalize(clan);
  const {emblems,shapes,colors,badge}=ClanDesign;
  const choices=(field,options,label,display)=>`<fieldset class="clan-options clan-options-${field}">
    <legend>${label}</legend><div class="clan-picks">${Object.entries(options).map(([id,[name]])=>
      `<label class="clan-pick"><input type="radio" name="${field}" value="${id}" ${initial[field]===id?'checked':''}>
      <span class="clan-choice-art">${display(id)}</span><span>${name}</span></label>`).join('')}</div></fieldset>`;
  const form=el(`<form class="clan-form clan-design-form">
    <header class="clan-design-preview">
      <span class="clan-preview-art">${badge(initial)}</span>
      <div><b class="clan-preview-name">${clan?safeText(clan.name):'Новый клан'}</b><small></small></div>
    </header>
    <div class="clan-design-fields">
      ${clan?'':`<label for="clan-name"><b>Название</b></label>
        <input id="clan-name" name="name" required minlength="3" maxlength="24" placeholder="От 3 до 24 символов" autocomplete="off">`}
      ${choices('emblem',emblems,'Эмблема',id=>badge({...initial,emblem:id}))}
      ${choices('shape',shapes,'Форма щита',id=>badge({...initial,shape:id}))}
      ${choices('color',colors,'Цвет герба',id=>`<i class="clan-swatch" style="--clan-light:${colors[id][1]};--clan-dark:${colors[id][2]}"></i>`)}
    </div>
    <footer><div class="clan-error" role="alert"></div>
      <div class="row"><button class="btn gray cancel" type="button">Отмена</button>
      <button class="btn gold create" type="submit">${clan?'Сохранить':'Создать'}</button></div></footer>
  </form>`);
  const dialog=modal(clan?'Оформление клана':'Создание клана',form,[],{dismiss:false,className:'clan-design-dialog'});
  const submit=$('.create',form),cancel=$('.cancel',form),error=$('.clan-error',form);
  const fields=$('.clan-design-fields',form);
  const values=()=>new FormData(form);
  const designOf=data=>ClanDesign.normalize(Object.fromEntries(data));
  const nameOf=data=>String(data.get('name')||'').normalize('NFC').trim().replace(/ +/g,' ');
  function updatePreview(event){
    const data=values(),design=designOf(data);
    $('.clan-preview-name',form).textContent=clan?.name||nameOf(data)||'Новый клан';
    if(event?.target.name==='name')return;
    $('.clan-preview-art',form).innerHTML=badge(design);
    for(const input of fields.querySelectorAll('[name=emblem],[name=shape]')){
      const choice={...design,[input.name]:input.value};
      $('.clan-choice-art',input.parentElement).innerHTML=badge(choice);
    }
    for(const [property,value] of [['--crest-light',colors[design.color][1]],['--crest-dark',colors[design.color][2]]]){
      form.style.setProperty(property,value);
    }
    $('.clan-design-preview small',form).textContent=`${emblems[design.emblem][0]} · ${colors[design.color][0]}`;
  }
  fields.addEventListener('input',updatePreview);
  updatePreview();
  cancel.onclick=dialog.close;
  form.onsubmit=async event=>{
    event.preventDefault();
    if(submit.disabled)return;
    const data=values(),name=clan?.name||nameOf(data);
    if(!clan&&!/^[\p{L}\p{N}][\p{L}\p{N}_ -]{1,22}[\p{L}\p{N}]$/u.test(name)){
      error.textContent='Введите 3–24 символа. Можно использовать буквы, цифры, пробел, дефис и подчёркивание.';
      return;
    }
    for(const input of form.elements)input.disabled=true;
    error.textContent='';
    try{
      await commit(name,designOf(data));
      dialog.close();
    }catch(e){
      error.textContent=e.message;
      for(const input of form.elements)input.disabled=false;
    }
  };
}
let gTab='clan-boss';
function openClanInvite(accept){
  const form=el('<form class="clan-form"><label for="clan-invite-code">Код приглашения</label><input id="clan-invite-code" name="name" maxlength="36" required autocomplete="off" spellcheck="false"><div class="clan-error" role="alert"></div><div class="row"><button type="button" class="btn gray cancel">Отмена</button><button type="submit" class="btn gold">Вступить</button></div></form>');
  const dialog=modal('Вступить в клан',form,[],{dismiss:false});
  const button=$('[type=submit]',form),cancel=$('.cancel',form),error=$('.clan-error',form);
  cancel.onclick=dialog.close;
  form.onsubmit=async event=>{
    event.preventDefault();
    const code=$('input',form).value.trim();
    if(!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(code)){
      error.textContent='Введите код из приглашения владельца клана.';return;
    }
    button.disabled=cancel.disabled=true;error.textContent='';
    try{await accept(code);dialog.close()}
    catch(e){error.textContent=e.message;button.disabled=cancel.disabled=false}
  };
}
async function openClanDirectory(joined){
  const content=el('<div class="clan-directory" aria-live="polite">Загружаем кланы…</div>');
  const dialog=modal('Открытые кланы',content,[{t:'Закрыть',c:'gray'}],{keyboard:true});
  try{
    const entries=await NeonAccounts.listOpenClans();
    if(!content.isConnected)return;
    content.innerHTML=entries.length?entries.map((entry,i)=>`<div class="li"><div class="ic">${ClanDesign.badge(entry)}</div><div class="tx"><b>${safeText(entry.name)}</b><small>Участников · ${entry.members}</small></div><button class="btn sm gold" data-clan="${i}">Вступить</button></div>`).join(''):'<p>Пока нет открытых кланов.</p>';
    const error=el('<div class="clan-error" role="alert"></div>');content.appendChild(error);
    const buttons=Array.from(content.querySelectorAll('[data-clan]'));
    for(const button of buttons)button.onclick=async()=>{
      buttons.forEach(el=>el.disabled=true);error.textContent='';
      try{
        const state=await NeonAccounts.joinOpenClan(entries[Number(button.dataset.clan)].id);
        joined(state);dialog.close();
      }catch(e){error.textContent=e.message;buttons.forEach(el=>el.disabled=false)}
    };
  }catch(e){content.textContent=e.message}
}
function openGuild(){
  if(modeLock('guild'))return;if(!teamCheck())return;
  const o=el('<section class="gacha clan-screen"></section>');$('#app').appendChild(o);
  const cloudClan=NeonAccounts.active?.kind==='cloud';
  const clans=cloudClan?{status:NeonAccounts.readClan,begin:NeonAccounts.beginClan,finish:NeonAccounts.finishClan}:null;
  let clan=null,loading=cloudClan,loadError=false,busy=false,fetching=false,poll=0;
  function receive(state){
    if(state&&clan&&state.name===clan.name){
      const {emblem,shape,color,openJoin,role,members}=clan;
      const roster=state.members?.map(member=>({...members?.find(previous=>previous.name===member.name),...member}));
      clan={emblem,shape,color,openJoin,role,...state,members:roster||members};
    }else clan=state;
    const receipts=S.guild.bossReceipts||={};
    const awards=(state?.awards||[]).filter(a=>!receipts[a.id]);
    for(const award of awards)receipts[award.id]=true;
    return awards.length?grantBatch(awards.map(award=>award.items)):[];
  }
  async function submitBoss(){
    const pending=S.guild.bossSubmission;
    if(!pending)return [];
    try{
      const outcome=await clans.finish(pending.id,pending.damage);
      delete S.guild.bossSubmission;
      ensureDaily();S.daily.q.guild=(S.daily.q.guild||0)+1;
      const rewards=receive(outcome.state);
      save();
      toast(outcome.cleared?'Этап пройден':outcome.applied?'Урон клану: '+fmt(outcome.applied):'Попытка учтена');
      return rewards;
    }catch(e){
      if(['ATTEMPT_EXPIRED','ATTEMPT_NOT_FOUND'].includes(e.code)){delete S.guild.bossSubmission;save()}
      toast(e.message);
      return [];
    }
  }
  const render=()=>{
    o.innerHTML=`<div class="row" style="margin-bottom:10px"><button class="btn sm gray back">← Назад</button><span class="sp"></span><span class="chip">${RES.guildCoins.i} ${fmt(S.guildCoins)}</span></div>
    <section class="card clan-card"><div class="row"><span class="clan-emblem">${ClanDesign.badge(clan||{})}</span><div class="sp"><b style="font-size:18px">${clan?safeText(clan.name):'Кланы'}</b><div class="mut">${clan?(cloudClan?'Ваш облачный клан':'Ваш клан на этом устройстве'):loading?'Загрузка клана…':loadError?'Не удалось загрузить клан':cloudClan?'Создайте клан или найдите открытый':'Войдите в облачный аккаунт для игры в клане'}</div></div></div>
    ${clan?.leader&&clan.emblem?'<button class="btn sm gray clan-edit">Изменить герб</button>':''}
    ${clan||loading||!cloudClan?'':`<div class="row clan-entry"><button class="btn gold clan-create">${loadError?'Повторить загрузку':'Создать клан'}</button>${cloudClan&&!loadError?'<button class="btn cyan clan-discover">Открытые кланы</button><button class="btn gray clan-join">По коду</button>':''}</div>`}</section>
    <div class="tabs clan-tabs">${[['clan-boss','Клановые боссы'],['tree','Навыки'],['shop','Лавка'],['mem','Участники']].map(([k,n])=>`<button data-t="${k}" class="${gTab===k?'on':''}">${n}</button>`).join('')}</div><div class="body"></div>`;
    o.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{gTab=b.dataset.t;render()});$('.back',o).onclick=()=>{clearInterval(poll);o.remove();refresh()};const B=$('.body',o);
    const newClan=$('.clan-create',o);
    if(newClan)newClan.onclick=()=>{
      if(loadError){loadClan();return}
      openClanForm(async (name,crest)=>{
        receive(await NeonAccounts.createClan(name,crest));
        gTab='clan-boss';render();
      });
    };
    const edit=$('.clan-edit',o);
    if(edit)edit.onclick=()=>openClanForm(async (_,design)=>{
      receive(await NeonAccounts.updateClanDesign(design));
      render();
    },clan);
    const join=$('.clan-join',o);
    if(join)join.onclick=()=>openClanInvite(async code=>{
      receive(await NeonAccounts.joinClan(code));gTab='clan-boss';render();
    });
    const discover=$('.clan-discover',o);
    if(discover)discover.onclick=()=>openClanDirectory(state=>{
      receive(state);gTab='clan-boss';render();
    });
    if(gTab==='clan-boss')renderBoss(B);
    if(gTab==='tree'){B.innerHTML=`<div class="mut" style="margin-bottom:8px">Каждый уровень: +2% АТК и HP всем героям класса.</div>`+['war','mage','tank','sup'].map(c=>{const l=S.guild.tree[c]||0,cost=150*(l+1);return`<div class="li"><div class="ic">${CLS[c].i}</div><div class="tx"><b>${CLS[c].n} · ур. ${l}/20</b><small>Сейчас +${l*2}% АТК/HP</small><div class="bar" style="margin-top:4px"><i style="width:${l*5}%"></i></div></div><button class="btn sm ${S.guildCoins>=cost&&l<20?'gold':'gray'}" data-c="${c}">🏅${cost}</button></div>`}).join('');
      B.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c,l=S.guild.tree[c]||0,cost=150*(l+1);if(l>=20||S.guildCoins<cost){toast('Не хватает жетонов');return}S.guildCoins-=cost;S.guild.tree[c]=l+1;SFX.heal();save();render();renderTop()})}
    if(gTab==='shop'){const items=[{n:'5 билетов призыва',c:400,it:{tickets:5}},{n:'5 ядер спрайтов',c:400,it:{cores:5}},{n:'10 UR-осколков',c:900,it:{urShard:10}},{n:'Фиолетовое снаряжение',c:300,it:{gear:['w3','a3','h3','b3']}},{n:'200 000 золота',c:150,it:{gold:200000}}];
      B.innerHTML=items.map((x,i)=>`<div class="li"><div class="tx"><b>${x.n}</b></div><button class="btn sm ${S.guildCoins>=x.c?'gold':'gray'}" data-i="${i}">🏅${x.c}</button></div>`).join('');
      B.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const x=items[+b.dataset.i];if(S.guildCoins<x.c){toast('Не хватает жетонов');return}S.guildCoins-=x.c;showRewards(grant(x.it));render();renderTop()})}
    if(gTab==='mem'){
      const players=clan?.members||[],roles={leader:'Глава',deputy:'Заместитель',elder:'Старейшина',member:'Участник'};
      B.innerHTML=`${players.length?players.map(b=>`<div class="li"><div class="ic">${ICON.svg('user')}</div><div class="tx"><button type="button" class="btn sm gray" data-public-name="${safeText(b.name)}">${safeText(b.name)}</button><small>${roles[b.role]||(b.leader?'Глава':'Участник')}</small></div>${b.id&&!b.leader&&(clan.leader||clan.role==='deputy'&&['member','elder'].includes(b.role))?`<button class="btn sm gray" data-member="${safeText(b.id)}">Управление</button>`:''}</div>`).join(''):'<div class="card">Список появится после вступления в клан.</div>'}
        ${clan?.leader&&typeof clan.openJoin==='boolean'?`<section class="card clan-access"><b>Настройки вступления</b><label><input type="checkbox" class="join-mode" ${clan.openJoin?'checked':''}> Открытый клан</label><small>Игроки смогут вступить из списка открытых кланов.</small><div class="clan-error" role="alert"></div></section>`:''}
        ${clan?.invite?`<section class="card clan-invitation"><b>Приглашение в клан</b><div class="row"><input readonly aria-label="Код приглашения" value="${safeText(clan.invite)}"><button class="btn sm cyan copy-invite">Копировать</button></div></section>`:''}`;
      B.querySelectorAll('[data-public-name]').forEach(btn=>btn.onclick=()=>openPublicPlayer(btn.dataset.publicName));
      async function memberAction(fn){if(busy||fetching)return;busy=true;try{receive(await fn());render()}catch(e){toast(e.message)}finally{busy=false}}
      B.querySelectorAll('[data-member]').forEach(btn=>btn.onclick=()=>{
        const target=players.find(p=>p.id===btn.dataset.member);if(!target)return;
        const actions=[{t:'Отмена',c:'gray'}];
        if(clan.leader)for(const role of ['member','deputy','elder'])if(target.role!==role)actions.push({t:roles[role],c:'gold',fn:()=>memberAction(()=>NeonAccounts.setClanRole(target.id,role))});
        actions.push({t:'Исключить',c:'gray',fn:()=>modal('Исключение участника','Исключить '+safeText(target.name)+' из клана?',[{t:'Отмена',c:'gray'},{t:'Исключить',c:'gold',fn:()=>memberAction(()=>NeonAccounts.kickClanMember(target.id))}])});
        modal('Управление участником',safeText(target.name),actions);
      });
      if(cloudClan&&clan&&(clan.leader||['deputy','elder'].includes(clan.role))){
        const rally=el('<button class="btn gold" style="width:100%;margin-top:8px">Призвать к атаке босса</button>');B.appendChild(rally);
        rally.onclick=async()=>{if(rally.disabled)return;rally.disabled=true;try{await NeonAccounts.rallyClan();toast('Призыв отправлен в чат клана')}catch(e){toast(e.message)}finally{rally.disabled=false}};
      }
      if(cloudClan&&clan){
        const action=el('<button class="btn gray clan-membership-action" style="width:100%;margin-top:12px">'+(clan.leader?'Удалить клан':'Покинуть клан')+'</button>');
        B.appendChild(action);
        action.onclick=()=>{
          if(busy||fetching||S.guild.bossSubmission||clan.pending){toast('Сначала завершите текущую попытку');return}
          const leader=clan.leader;
          modal(leader?'Удаление клана':'Выход из клана',leader?'Клан, его состав и прогресс боссов будут удалены. Это действие необратимо.':'Вы покинете клан. Продолжить?',[{t:'Отмена',c:'gray'},{t:leader?'Удалить':'Выйти',c:'gold',fn:async()=>{
            if(busy||fetching||!clan||clan.leader!==leader)return;
            busy=true;action.disabled=true;
            try{await (leader?NeonAccounts.deleteClan():NeonAccounts.leaveClan());receive(null);gTab='clan-boss';toast(leader?'Клан удалён':'Вы покинули клан');render()}
            catch(e){toast(e.message)}
            finally{busy=false;action.disabled=false}
          }}]);
        };
      }
      const mode=$('.join-mode',B);
      if(mode)mode.onchange=async()=>{
        if(busy||fetching){mode.checked=clan.openJoin;return}
        busy=mode.disabled=true;
        const error=$('.clan-error',B);error.textContent='';
        try{await NeonAccounts.setClanOpen(mode.checked);clan={...clan,openJoin:mode.checked}}
        catch(e){mode.checked=clan.openJoin;error.textContent=e.message}
        finally{busy=mode.disabled=false}
      };
      const copy=$('.copy-invite',B);
      if(copy)copy.onclick=async()=>{
        try{await navigator.clipboard.writeText(clan.invite);toast('Код скопирован')}
        catch{$('.clan-invitation input',B).select()}
      };
    }
  };
  function renderBoss(B){
    if(!clan){
      B.innerHTML=`<div class="card"><b>Клановые боссы</b><p>${loading?'Загружаем состояние…':cloudClan?'Создайте клан или вступите в существующий.':'Войдите в облачный аккаунт, чтобы открыть клановых боссов.'}</p></div>`;
      return;
    }
    const {stages,maxTries,art,raidDamage}=ClanBosses;
    const stage=stages[clan.stage-1],num=n=>n.toLocaleString('ru-RU');
    const progress=stages.map((spec,i)=>{
      const n=i+1,passed=n<clan.stage,active=n===clan.stage;
      const state=passed?'Пройден':active?'Открыт':'Закрыт';
      return `<li class="${passed?'passed':active?'current':'locked'}" ${active?'aria-current="step"':''}><b>${n}</b><span>${state}</span></li>`;
    }).join('');
    const rewardStatus=clan.awards.length?`<small>Получено наград за этапы: ${clan.awards.length}</small>`:'';
    B.innerHTML=`<section class="clan-boss-panel"><div class="clan-route"><div class="clan-route-heading"><b>Путь завоевателя</b><span>${Math.min(clan.stage-1,stages.length)} / ${stages.length} пройдено</span></div><ol class="clan-stages" aria-label="Этапы босса">${progress}</ol></div>
    ${!stage?`<div class="card clan-chain-complete"><span>${ICON.svg('medal')}</span><b>Цепочка пройдена</b>${rewardStatus}</div>`:
     `<div class="clan-boss-stage" style="--boss:${stage.color}">
        <p class="boss-stage-number">Этап ${clan.stage} из ${stages.length}</p><h1>${stage.name}</h1>
        <img src="${art(stage)}" alt="">
        <div class="boss-health"><div class="row"><b class="sp">Здоровье босса</b><span>${num(clan.hp)} / ${num(stage.max)}</span></div>
        <progress value="${clan.hp}" max="${stage.max}" aria-label="Здоровье босса"></progress></div>
      </div>
      <section class="card boss-rules"><b>${stage.attack}</b><p>${stage.rule}</p>
        <div class="row"><b class="sp">Награда участнику</b><div class="boss-items">${itemsText(stage.items)}</div></div>
      </section>
      <div class="clan-boss-controls">
        <div class="row"><b class="sp">Попытки сегодня</b><span>${clan.tries} / ${maxTries}</span></div>
        <div class="row"><button class="btn pink boss-challenge" ${busy||clan.pending==='raid'||(!clan.tries&&!clan.pending)?'disabled':''}>${clan.pending==='challenge'?'Продолжить бой':'Вызов'}</button>
        <button class="btn cyan boss-raid" ${busy||clan.pending==='challenge'||!clan.best||(!clan.tries&&!clan.pending)?'disabled':''}>Рейд</button></div>
        <p>${!clan.tries&&!clan.pending?'Попытки исчерпаны. Возвращайтесь после ежедневного сброса.':clan.best?'Рейд · до '+num(raidDamage(clan.best))+' урона':'Рейд откроется после первого успешного удара.'}</p>
      </div>`}${S.guild.bossSubmission?`<div class="card"><button class="btn sm cyan boss-resend" ${busy?'disabled':''}>Повторить отправку результата</button></div>`:''}</section>`;
    const track=$('.clan-stages',B),current=track?.querySelector('.current');
    if(current)track.scrollLeft=Math.max(0,current.offsetLeft-track.offsetLeft-track.clientWidth/2+current.offsetWidth/2);
    const challenge=$('.boss-challenge',B),raid=$('.boss-raid',B),resend=$('.boss-resend',B);
    if(challenge)challenge.onclick=()=>runBoss('challenge');
    if(raid)raid.onclick=()=>modal('Рейд на босса',`<p>Быстрая попытка против <b>${stage.name}</b>. Урон до ${num(raidDamage(clan.best))}, расходуется одна попытка.</p>`,
      [{t:'Отмена',c:'gray'},{t:'Начать рейд',c:'gold',fn:()=>{runBoss('raid')}}]);
    if(resend)resend.onclick=async()=>{
      if(busy)return;
      busy=true;render();const rewards=await submitBoss();busy=false;render();
      if(rewards.length){showRewards(rewards);renderTop()}
    };
  }
  async function runBoss(mode){
    if(!clan||busy||!teamCheck())return;
    busy=true;const stageNumber=clan.stage;render();
    try{
      if(S.guild.bossSubmission){
        const rewards=await submitBoss();if(rewards.length)showRewards(rewards);
        return;
      }
      const ticket=await clans.begin(mode,stageNumber);
      const spec=ClanBosses.stages[ticket.stage-1];
      if(mode==='raid'){
        S.guild.bossSubmission={id:ticket.id,damage:0};save();
        const rewards=await submitBoss();if(rewards.length)showRewards(rewards);
        return;
      }
      const boss={name:spec.name,lvl:spec.level,clanBoss:spec.id,clanArt:ClanBosses.art(spec),col:spec.color,
        specialty:spec.attack,el:spec.el,cls:'tank',rar:'UR',boss:true,st:{hp:ticket.hp,atk:spec.atk,def:spec.def,res:spec.def,spd:91,crit:.05,pen:0}};
      o.style.display='none';
      await Battle.run({title:spec.name,ally:playerTeamUnits(),enemy:[boss],allySprite:allySprite(),bg:'guild_boss',bgOpt:{rifts:1},
        maxRounds:4,resultTitle:'ВЫЗОВ ЗАВЕРШЁН',
        onResult:async result=>{
          S.guild.bossSubmission={id:ticket.id,damage:Math.round(result.enemyDmg)};save();
          return submitBoss();
        }});
    }catch(e){
      toast(e.message);
      if(e.code==='STAGE_CHANGED'){try{receive(await clans.status())}catch{}}
    }finally{
      busy=false;
      if(o.isConnected){o.style.display='';render();renderTop()}
    }
  }
  async function loadClan(visible=true){
    if(!clans||busy||fetching)return;
    fetching=true;
    if(visible){loading=true;loadError=false;render()}
    try{
      const updated=await clans.status();
      if(!o.isConnected||busy)return;
      if(!visible&&JSON.stringify(updated)===JSON.stringify(clan))return;
      loadError=false;
      const rewards=receive(updated);
      if(rewards.length){if(visible)showRewards(rewards);else toast('Получена награда за этап клана');renderTop()}
    }catch{if(visible)loadError=true}
    finally{
      fetching=false;
      if(visible)loading=false;
      if(o.isConnected&&!busy&&(visible||gTab==='clan-boss'||gTab==='mem')){
        // Avoid replacing a focused button when only a background poll ran.
        const signature=JSON.stringify(clan);
        if(visible||o.dataset.clanStatus!==signature){o.dataset.clanStatus=signature;render();renderTop()}
      }
    }
  }
  if(cloudClan){
    loadClan();
    poll=setInterval(()=>{
      if(!o.isConnected){clearInterval(poll);return}
      if(document.hidden||$('.modal')||$('.pull-ov')||$('#battle')||loading)return;
      loadClan(false);
    },5500);
  }else{
    render();
  }
}

// ---------- BOOT ----------


// ===== Title screen: heroes chase monsters through the forest =====
// ===== TUTORIAL: spotlight + pointing hand + helper dialog =====
const TUT=(()=>{
  const HELPER={name:'Астелия Вейн',img:'art/big/astra.webp'};
  const byText=(sel,txt)=>[...document.querySelectorAll(sel)].find(b=>b.textContent.includes(txt));
  const vis=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight?e:null};
  const STEPS=[
    {say:'Привет, Курьер! Я Астелия Вейн. Терминал, который ты нашёл, вытаскивает героев из других серверов. Давай покажу, как тут всё устроено!'},
    {find:()=>$('.sbtn.fest'),say:'Это Храм призыва. Здесь появляются новые герои. Нажми сюда!'},
    {find:()=>$('.p10'),say:'Первый фестивальный призыв ×10 гарантирует героя UR. Жми!'},
    {find:()=>$('.pull-ov .ok'),wait:1,say:'Отличный улов! Новые герои уже в твоей коллекции. Закрой окно.'},
    {find:()=>byText('.btn','Назад'),say:'Теперь вернёмся в город.'},
    {find:()=>$('#nav button[data-k=heroes]'),say:'В разделе «Герои» собирают отряд и качают бойцов.'},
    {find:()=>$('.auto'),say:'Кнопка «Авто» сама поставит в отряд пятерых самых сильных.'},
    {find:()=>$('.hc[data-id]'),say:'Нажми на героя, чтобы открыть его карточку.'},
    {find:()=>$('.l1'),say:'«Уровень» повышает силу героя за золото и опыт. Попробуй!'},
    {find:()=>$('.hd2-back'),say:'Сила растёт! Возвращаемся назад.'},
    {find:()=>$('#nav button[data-k=battle]'),say:'Пора в бой! Открой «Битвы».'},
    {find:()=>$('.stg.now .go'),say:'Это кампания. Каждый пройденный этап увеличивает доход в лагере. Начинай бой!'},
    {find:()=>$('.r-ok'),wait:1,say:'Бой идёт сам. Герои атакуют, а накопив энергию, бьют ультой. Жми «Продолжить», когда закончится.'},
    {find:()=>$('#nav button[data-k=camp]'),say:'Пока тебя нет, отряд добывает золото и опыт в лагере. Загляни туда.'},
    {find:()=>$('.claim'),say:'Собирай награду хотя бы раз в 12 часов, иначе лагерь перестанет копить.'},
    {find:()=>$('#nav button[data-k=city]'),say:'Последнее — вернёмся в город.'},
    {find:()=>byText('.sbtn','Задания'),say:'Здесь ежедневные задания. Выполняй их и забирай сундуки с наградами.'},
    {say:'Вот и всё! Если что-то забудешь, при первом входе в любой раздел я подскажу. Удачи, Курьер!',end:1},
  ];
  let i=-1,root,raf,el=null,skipT=0;
  function build(){root=document.createElement('div');root.className='tut';root.innerHTML=`<div class="tb t1"></div><div class="tb t2"></div><div class="tb t3"></div><div class="tb t4"></div><div class="tfull"></div><div class="tring"></div><div class="thand"><svg viewBox="0 0 48 48"><path d="M18 44c-4-4-9-10-9-14 0-2 2-3 4-2l4 4V8a3 3 0 0 1 6 0v14l2-1a3 3 0 0 1 4 2l1-1a3 3 0 0 1 4 2l1-.5a3 3 0 0 1 4 2.5V34c0 5-3 10-6 10z" fill="#fff8e6" stroke="#5a1e06" stroke-width="2.5" stroke-linejoin="round"/></svg></div>
    <div class="tdlg"><img src="${HELPER.img}" alt=""><div class="tbox"><b>${HELPER.name}</b><p></p><small class="tnext">Нажми, чтобы продолжить</small></div><button class="tskip">Пропустить</button></div>`;
    document.body.appendChild(root);
    $('.tfull',root).onclick=()=>{if(!STEPS[i].find)next()};
    $('.tdlg',root).onclick=e=>{if(e.target.classList.contains('tskip')){finish();return}if(!STEPS[i].find)next()};
    document.addEventListener('click',onClick,true)}
  function onClick(e){const s=STEPS[i];if(!s||!s.find||!el)return;if(el.contains(e.target)||e.target===el){const k=i;setTimeout(()=>{if(i===k)next()},60)}}
  function typeText(t){const p=$('.tdlg p',root);p.textContent='';let n=0;clearInterval(typeText.iv);typeText.iv=setInterval(()=>{n+=2;p.textContent=t.slice(0,n);if(n>=t.length)clearInterval(typeText.iv)},18)}
  function next(){i++;if(i>=STEPS.length){finish();return}const s=STEPS[i];typeText(s.say);root.classList.toggle('free',!s.find);$('.tnext',root).style.display=s.find?'none':'';root.classList.remove('pop');void root.offsetWidth;root.classList.add('pop');SFX.click&&SFX.click()}
  function loop(){raf=requestAnimationFrame(loop);const s=STEPS[i];if(!s)return;
    if(!s.find){el=null;root.classList.remove('hidden','nohole');return}
    el=vis(s.find());
    if(!el){root.classList.add(s.wait?'hidden':'nohole');return}
    root.classList.remove('hidden','nohole');
    const r=el.getBoundingClientRect(),pd=6,x=r.left-pd,y=r.top-pd,w=r.width+pd*2,h=r.height+pd*2;
    const [a,b,c,d]=root.querySelectorAll('.tb');
    a.style.cssText=`left:0;top:0;right:0;height:${Math.max(0,y)}px`;b.style.cssText=`left:0;top:${y+h}px;right:0;bottom:0`;c.style.cssText=`left:0;top:${y}px;width:${Math.max(0,x)}px;height:${h}px`;d.style.cssText=`left:${x+w}px;top:${y}px;right:0;height:${h}px`;
    const ring=$('.tring',root);ring.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    const hand=$('.thand',root);const below=r.top<innerHeight*.55;hand.style.left=(r.left+r.width/2-10)+'px';hand.style.top=(below?r.bottom+4:r.top-58)+'px';hand.classList.toggle('up',!below);
    root.querySelector('.tdlg').classList.toggle('top',r.top>innerHeight*.55)}
  function start(){if(root)return;S.tut2=1;S.newbie=S.stage<=2?1:0;save();build();i=-1;next();loop()}
  function finish(){cancelAnimationFrame(raf);clearInterval(typeText.iv);document.removeEventListener('click',onClick,true);if(root)root.remove();root=null;S.tut2=1;save()}
  // first-visit hints for sections
  const HINTS={camp:'Это лагерь. Пока ты не в игре, отряд добывает золото и опыт. Сундук копится до 12 часов, не забывай собирать!',
    sprites:'Спрайты — твои компаньоны. Они бьют навыком в бою, а собранные пары в альбоме дают бонус всем героям.',
    shop:'В лавке продаются наборы, пропуск и алмазы. Бесплатные награды отмечены зелёной кнопкой «Взять».',
    battle:'Кампания — главный путь вперёд. Каждые 10 этапов здесь босс главы, а за победу над ним дают 10 купонов призыва.',
    heroes:'Отряд — это 5 героев. Танки и воины встают вперёд. Три и больше героя одной стихии дают бонус к атаке.'};
  function hint(k){if(root||!S.newbie||!HINTS[k]||(S.hints||{})[k])return;S.hints=S.hints||{};S.hints[k]=1;save();
    const h=document.createElement('div');h.className='tut hintmode';h.innerHTML=`<div class="tfull"></div><div class="tdlg"><img src="${HELPER.img}" alt=""><div class="tbox"><b>${HELPER.name}</b><p>${HINTS[k]}</p><small class="tnext">Нажми, чтобы закрыть</small></div></div>`;document.body.appendChild(h);h.classList.add('pop','free');h.onclick=()=>h.remove()}
  return{start,hint,active:()=>!!root}})();

// ===== FEATURES v2: stage rewards, feature preview, formation, element cycle =====
const BIGLIST=['aurielle','lunelle','chrono','veira','astra','bastion','cipher','glitch','grom','lyra','mila','murr','nyx','phoenix','pixel','pyro','rain','raven','scrap','tesla','volta','zhar'];
const bigOrSmall=id=>BIGLIST.includes(id)?'art/big/'+id+'.webp':heroImg(id);
const STAGE_RW=[[2,{gems:100}],[4,{tickets:5}],[6,{gold:50000,gems:150}],[8,{tickets:5,gems:100}],[10,{urShard:10,gems:200}],[13,{tickets:10}],[16,{gems:300,cores:5}],[20,{urShard:20,tickets:10}],[25,{gems:500}],[30,{urShard:30,tickets:15}],[35,{gems:600,cores:10}],[40,{urShard:40,tickets:20}],[50,{urShard:60,gems:1000}]];
const MODE_LOCK={arena:6,rift:11,guild:16};
function modeLock(k){const need=MODE_LOCK[k];if(need&&S.stage<=need){toast(`Откроется после этапа ${stageName(need)}`);return true}return false}
const rwIcons=it=>Object.entries(it).map(([k,v])=>`<span class="rwi">${(RES[k]||{i:''}).i}<b>${fmt(v)}</b></span>`).join('');
function stageRwReady(){S.stageRw=S.stageRw||[];return STAGE_RW.some(([m])=>S.stage>m&&!S.stageRw.includes(m))}
function nextStageRw(){S.stageRw=S.stageRw||[];return STAGE_RW.find(([m])=>!S.stageRw.includes(m))}


const GEAR_ART={war_w:1,war_a:1,war_h:1,war_b:1,tank_w:1,tank_a:1,tank_h:1,tank_b:1,mage_w:1,mage_a:1,mage_h:1,mage_b:1,arch_w:1,arch_a:1,arch_h:1,arch_b:1,sup_w:1,sup_a:1,sup_h:1,sup_b:1};
function gearArt(slot,tier,cls,size){const key=GEAR_ART[cls+'_'+slot]?cls+'_'+slot:Object.keys(GEAR_ART).find(k=>k.endsWith('_'+slot));if(!key||tier==null)return null;
  return`<span class="gart" style="width:${size}px;height:${size}px;background-image:url(art/gear/gear_${key}.webp);background-size:${size*6}px ${size}px;background-position:-${tier*size}px 0"></span>`}
const BAG_GEAR_ICONS={"w":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#aab6c7\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#aab6c7\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M34 55 76 9 87 7 85 19 44 65Z\" fill=\"url(#m)\"/><path d=\"m26 49 29 28-7 7-29-28Z\" fill=\"url(#g)\"/><path d=\"m34 67-17 19-7-7 17-19Z\" fill=\"#614653\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#6be0a2\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#6be0a2\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 62 64 13 86 8 80 32 43 70Z\" fill=\"url(#m)\"/><path d=\"m22 52 35 23-8 9-35-23Z\" fill=\"url(#g)\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#65baff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#65baff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M34 55 76 9 87 7 85 19 44 65Z\" fill=\"url(#m)\"/><path d=\"m26 49 29 28-7 7-29-28Z\" fill=\"url(#g)\"/><path d=\"m34 67-17 19-7-7 17-19Z\" fill=\"#614653\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#65baff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#bd83ff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#bd83ff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 62 64 13 86 8 80 32 43 70Z\" fill=\"url(#m)\"/><path d=\"m22 52 35 23-8 9-35-23Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#bd83ff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ffc56a\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ffc56a\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M34 55 76 9 87 7 85 19 44 65Z\" fill=\"url(#m)\"/><path d=\"m26 49 29 28-7 7-29-28Z\" fill=\"url(#g)\"/><path d=\"m34 67-17 19-7-7 17-19Z\" fill=\"#614653\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ffc56a\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ffc56a\" stroke-width=\"3\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ff587d\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ff587d\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 62 64 13 86 8 80 32 43 70Z\" fill=\"url(#m)\"/><path d=\"m22 52 35 23-8 9-35-23Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ff587d\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ff587d\" stroke-width=\"3\"/></g></svg>"],"a":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#aab6c7\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#aab6c7\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 15 15 23 7 43 24 51 29 41 25 83 50 92 75 83 71 41 76 51 93 43 85 23 70 15 60 28 40 28Z\" fill=\"url(#m)\"/><path d=\"m30 35 20 14 20-14-5 39-15 10-15-10Z\" fill=\"url(#g)\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#6be0a2\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#6be0a2\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 15 15 23 7 43 24 51 29 41 25 83 50 92 75 83 71 41 76 51 93 43 85 23 70 15 60 28 40 28Z\" fill=\"url(#m)\"/><path d=\"m30 35 20 14 20-14-5 39-15 10-15-10Z\" fill=\"url(#g)\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#65baff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#65baff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 15 15 23 7 43 24 51 29 41 25 83 50 92 75 83 71 41 76 51 93 43 85 23 70 15 60 28 40 28Z\" fill=\"url(#m)\"/><path d=\"m30 35 20 14 20-14-5 39-15 10-15-10Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#65baff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#bd83ff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#bd83ff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 15 15 23 7 43 24 51 29 41 25 83 50 92 75 83 71 41 76 51 93 43 85 23 70 15 60 28 40 28Z\" fill=\"url(#m)\"/><path d=\"m30 35 20 14 20-14-5 39-15 10-15-10Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#bd83ff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ffc56a\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ffc56a\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 15 15 23 7 43 24 51 29 41 25 83 50 92 75 83 71 41 76 51 93 43 85 23 70 15 60 28 40 28Z\" fill=\"url(#m)\"/><path d=\"m30 35 20 14 20-14-5 39-15 10-15-10Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ffc56a\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ffc56a\" stroke-width=\"3\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ff587d\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ff587d\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M30 15 15 23 7 43 24 51 29 41 25 83 50 92 75 83 71 41 76 51 93 43 85 23 70 15 60 28 40 28Z\" fill=\"url(#m)\"/><path d=\"m30 35 20 14 20-14-5 39-15 10-15-10Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ff587d\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ff587d\" stroke-width=\"3\"/></g></svg>"],"h":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#aab6c7\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#aab6c7\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M17 69V42Q17 13 50 9 83 13 83 42V69L68 87 58 65H42L32 87Z\" fill=\"url(#m)\"/><path d=\"M24 43 50 51 76 43 70 60 30 60Z\" fill=\"#151225\"/><path d=\"M50 12 59 36 50 48 41 36Z\" fill=\"url(#g)\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#6be0a2\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#6be0a2\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M17 69V42Q17 13 50 9 83 13 83 42V69L68 87 58 65H42L32 87Z\" fill=\"url(#m)\"/><path d=\"M24 43 50 51 76 43 70 60 30 60Z\" fill=\"#151225\"/><path d=\"M50 12 59 36 50 48 41 36Z\" fill=\"url(#g)\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#65baff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#65baff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M17 69V42Q17 13 50 9 83 13 83 42V69L68 87 58 65H42L32 87Z\" fill=\"url(#m)\"/><path d=\"M24 43 50 51 76 43 70 60 30 60Z\" fill=\"#151225\"/><path d=\"M50 12 59 36 50 48 41 36Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#65baff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#bd83ff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#bd83ff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M17 69V42Q17 13 50 9 83 13 83 42V69L68 87 58 65H42L32 87Z\" fill=\"url(#m)\"/><path d=\"M24 43 50 51 76 43 70 60 30 60Z\" fill=\"#151225\"/><path d=\"M50 12 59 36 50 48 41 36Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#bd83ff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ffc56a\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ffc56a\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M17 69V42Q17 13 50 9 83 13 83 42V69L68 87 58 65H42L32 87Z\" fill=\"url(#m)\"/><path d=\"M24 43 50 51 76 43 70 60 30 60Z\" fill=\"#151225\"/><path d=\"M50 12 59 36 50 48 41 36Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ffc56a\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ffc56a\" stroke-width=\"3\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ff587d\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ff587d\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M17 69V42Q17 13 50 9 83 13 83 42V69L68 87 58 65H42L32 87Z\" fill=\"url(#m)\"/><path d=\"M24 43 50 51 76 43 70 60 30 60Z\" fill=\"#151225\"/><path d=\"M50 12 59 36 50 48 41 36Z\" fill=\"url(#g)\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ff587d\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ff587d\" stroke-width=\"3\"/></g></svg>"],"b":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#aab6c7\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#aab6c7\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M20 13H48L45 57 57 73 57 86H9V74L20 60Z\" fill=\"url(#m)\"/><path d=\"M56 13H83L80 57 92 73 92 86H46V74L56 60Z\" fill=\"url(#m)\"/><path d=\"M19 30H46M56 30H81M12 76H54M49 76H89\" stroke=\"url(#g)\" stroke-width=\"6\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#6be0a2\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#6be0a2\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M20 13H48L45 57 57 73 57 86H9V74L20 60Z\" fill=\"url(#m)\"/><path d=\"M56 13H83L80 57 92 73 92 86H46V74L56 60Z\" fill=\"url(#m)\"/><path d=\"M19 30H46M56 30H81M12 76H54M49 76H89\" stroke=\"url(#g)\" stroke-width=\"6\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#65baff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#65baff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M20 13H48L45 57 57 73 57 86H9V74L20 60Z\" fill=\"url(#m)\"/><path d=\"M56 13H83L80 57 92 73 92 86H46V74L56 60Z\" fill=\"url(#m)\"/><path d=\"M19 30H46M56 30H81M12 76H54M49 76H89\" stroke=\"url(#g)\" stroke-width=\"6\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#65baff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#bd83ff\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#bd83ff\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M20 13H48L45 57 57 73 57 86H9V74L20 60Z\" fill=\"url(#m)\"/><path d=\"M56 13H83L80 57 92 73 92 86H46V74L56 60Z\" fill=\"url(#m)\"/><path d=\"M19 30H46M56 30H81M12 76H54M49 76H89\" stroke=\"url(#g)\" stroke-width=\"6\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#bd83ff\" stroke=\"#fff0ce\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ffc56a\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ffc56a\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M20 13H48L45 57 57 73 57 86H9V74L20 60Z\" fill=\"url(#m)\"/><path d=\"M56 13H83L80 57 92 73 92 86H46V74L56 60Z\" fill=\"url(#m)\"/><path d=\"M19 30H46M56 30H81M12 76H54M49 76H89\" stroke=\"url(#g)\" stroke-width=\"6\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ffc56a\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ffc56a\" stroke-width=\"3\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"m\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5e4\"/><stop offset=\".32\" stop-color=\"#ff587d\"/><stop offset=\"1\" stop-color=\"#252039\"/></linearGradient><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0b8\"/><stop offset=\"1\" stop-color=\"#ff587d\"/></linearGradient></defs><g stroke=\"#181326\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M20 13H48L45 57 57 73 57 86H9V74L20 60Z\" fill=\"url(#m)\"/><path d=\"M56 13H83L80 57 92 73 92 86H46V74L56 60Z\" fill=\"url(#m)\"/><path d=\"M19 30H46M56 30H81M12 76H54M49 76H89\" stroke=\"url(#g)\" stroke-width=\"6\"/><path d=\"m50 30 7 12-7 12-7-12Z\" fill=\"#ff587d\" stroke=\"#fff0ce\"/><path d=\"M8 27 18 12 25 26M75 26 82 12 92 27\" fill=\"none\" stroke=\"#ff587d\" stroke-width=\"3\"/></g></svg>"]};
function bagGearArt(slot,tier,size){const svg=BAG_GEAR_ICONS[slot]?.[tier];return svg?`<img alt="" width="${size}" height="${size}" style="object-fit:contain;filter:drop-shadow(0 2px 3px #170e28)" src="data:image/svg+xml,${encodeURIComponent(svg)}">`:null}
function openBag(){let tab='res';
  const o=el(`<div class="gacha fx2" style="background:linear-gradient(rgba(10,4,30,.15),rgba(10,4,30,.1) 30%,rgba(10,4,30,.5)),url(art/bg_bag.webp) center top/cover"></div>`);$('#app').appendChild(o);
  const GI={w:'sword',a:'armor',h:'helmet',b:'boot'};
  const resourceInfo={
    gold:['Основная валюта для развития героев и экипировки.','Кампания, лагерь, награды клана.'],
    gems:['Премиальная игровая валюта.','Кампания, арена, награды событий.'],
    exp:['Опыт для повышения уровня героев.','Кампания и лагерь.'],
    tickets:['Билеты для призыва героев.','Награды входа, события и клановые боссы.'],
    cores:['Материал развития спрайтов.','Награды клановых боссов.'],
    guildCoins:['Валюта гильдии.','Клановые боссы.'],
    urShard:['Универсальные осколки мифических героев.','Разлом и награды призыва.'],
    hearts:['Валюта дружеского призыва.','Дружеская система.'],
    awk:['Материал пробуждения.','Награды и обмен Небесного затмения.'],
    riftKeys:['Ключи для тайника Разлома.','Награды и обмен Небесного затмения.']
  };
  const sources={gold:['Кампания',()=>go('battle')],exp:['Лагерь',()=>go('camp')],gems:['Арена',()=>openArena()],tickets:['События',()=>openRiftEvents()],cores:['Клан',()=>openGuild()],guildCoins:['Клан',()=>openGuild()],urShard:['Разлом',()=>openRift()]};
  function inspectResource(k){
    const r=RES[k];if(!r)return;
    const details=resourceInfo[k]||(k.startsWith('rs')?['Фрагмент реликвии.','Награды игровых режимов.']:['Материал улучшения.','Награды игровых режимов.']);
    const count=tab==='res'?S[k]:inv()[k],source=sources[k];
    const buttons=[{t:'Закрыть',c:'gray'}];
    if(source)buttons.push({t:source[0],c:'gold',fn:()=>{o.remove();source[1]()}});
    modal(r.n,`<div class="bag-inspect"><div class="bag-inspect-art">${r.i}</div><b>В наличии: ${fmt(count||0)}</b><p>${details[0]}</p><h3>Где получить</h3><p>${details[1]}</p></div>`,buttons,{keyboard:true});
  }
  function inspectGear(k){
    const slot=GEAR_SLOTS.find(x=>x.k===k[0]),tier=+k.slice(1),rar=GEAR_TIERS[tier];
    if(!slot||!rar)return;
    const names={atk:'Атака',hp:'Здоровье',def:'Защита',spd:'Скорость'};
    modal(gearName(slot.k,tier),`<div class="bag-inspect"><div class="bag-inspect-art">${gearArt(slot.k,tier,'war',80)||ICON.svg(GI[slot.k],'ri')}</div><b style="color:${rar.c}">${rar.n}</b><p>В сумке: ${fmt(S.bag[k]||0)}</p><h3>Характеристики</h3><p>${names[slot.st]}: +${GEAR_VAL[slot.st][tier]}</p><p>Можно экипировать героя в соответствующий слот.</p></div>`,[{t:'Закрыть',c:'gold'}],{keyboard:true});
  }
  const render=()=>{let cells='';
    if(tab==='res'){cells=Object.keys(RES).filter(k=>k!=='gear'&&k!=='pxp'&&(S[k]||0)>0).map(k=>`<button type="button" class="bgc" data-resource="${k}" style="background-image:url(art/icons/frame_3.png);cursor:pointer"><span class="bgi">${RES[k].i}</span><b>${fmt(S[k])}</b><small>${RES[k].n}</small></button>`).join('')}
    else if(tab==='craft'||tab==='shard'){cells=Object.entries(inv()).filter(([k,v])=>v>0&&RES[k]&&(tab==='shard'?k.startsWith('rs'):!k.startsWith('rs'))).map(([k,v])=>`<button type="button" class="bgc" data-resource="${k}" style="background-image:url(art/icons/frame_${+k.slice(-1)+1}.png);cursor:pointer"><span class="bgi">${itemBig(k[0]==='i'?0:k[0]==='c'?1:2,+k.slice(-1),48)}</span><b>×${fmt(v)}</b><small>${RES[k].n}</small></button>`).join('')}
    else{cells=Object.entries(S.bag||{}).filter(([k,v])=>v>0&&GEAR_SLOTS.some(slot=>slot.k===k[0])&&GEAR_TIERS[+k.slice(1)]).sort((a,b)=>+b[0].slice(1)-+a[0].slice(1)).map(([k,v])=>{const sl=GEAR_SLOTS.find(x=>x.k===k[0]),t=+k.slice(1);return`<button type="button" class="bgc" data-gear="${k}" style="background-image:url(art/icons/frame_${t+1}.png)"><span class="bgi">${gearArt(k[0],t,'war',52)||ICON.svg(GI[k[0]]||'bag','ri')}</span><b>×${v}</b><small style="color:${GEAR_TIERS[t].c}">${gearName(k[0],t)}</small></button>`}).join('')}
    o.innerHTML=`<div class="row" style="padding:10px"><button class="btn sm gray back">← Назад</button><span class="sp"></span></div><div class="ftitle">Сумка</div>
    <div style="position:absolute;left:8px;right:8px;top:16%;bottom:10px;min-height:0;display:flex;flex-direction:column;background:linear-gradient(#261b40,#151022);border:3px solid #f2c14e;box-shadow:0 0 0 2px #6b3410;border-radius:18px;padding:10px">
      <div class="bag-tabs">${[['res','Ресурсы'],['gear','Броня'],['craft','Чипы'],['shard','Осколки']].map(([key,label])=>`<button class="btn sm ${tab===key?'gold':'gray'}" data-bag-tab="${key}">${label}</button>`).join('')}</div>
      <div class="bgrid bag-grid">${cells||'<div style="grid-column:1/-1;text-align:center;color:#8a5a2a;font:700 14px Philosopher,serif;padding:20px">Пока пусто — проходи этапы кампании</div>'}</div>
      ${tab==='gear'?'<button class="btn gold eqb" style="margin-top:8px">Надеть лучшее на отряд</button>':''}</div>`;
    $('.back',o).onclick=()=>{o.remove();refresh()};o.querySelectorAll('[data-bag-tab]').forEach(button=>button.onclick=()=>{tab=button.dataset.bagTab;render()});
    o.querySelectorAll('[data-resource]').forEach(button=>button.onclick=()=>inspectResource(button.dataset.resource));
    o.querySelectorAll('[data-gear]').forEach(button=>button.onclick=()=>inspectGear(button.dataset.gear));
    const eb=$('.eqb',o);if(eb)eb.onclick=()=>{S.team.filter(Boolean).forEach(id=>equipBest(id));save();toast('Снаряжение надето');render()}};
  render()}
function openStageRewards(){
  S.stageRw=S.stageRw||[];
  const o=el('<section class="gacha fx2 reward-screen campaign-rewards"></section>');$('#app').appendChild(o);
  const eligible=()=>STAGE_RW.filter(([m])=>S.stage>m&&!S.stageRw.includes(m));
  function claim(stages){
    if(!stages.length)return;
    S.stageRw.push(...stages.map(([m])=>m));
    const lines=grantBatch(stages.map(([,items])=>items));
    renderTop();render();showRewards(lines,'Награды кампании');
  }
  function render(){
    const ready=eligible().length,scroll=$('.reward-body',o)?.scrollTop||0;
    o.innerHTML=`<header class="reward-top row"><button class="btn sm gray back">← Назад</button></header>
      <div class="reward-body"><div class="ftitle">Награды кампании</div>
      ${STAGE_RW.map(([m,it])=>{const ok=S.stage>m,got=S.stageRw.includes(m);
        return `<div class="srw ${got?'got':ok?'ready':''}"><div class="srh">Пройти этап ${stageName(m)}</div><div class="srb"><div class="its">${rwIcons(it)}</div>${got?`<span class="srok">${ICON.svg('check','ri big')}</span>`:ok?`<button class="btn gold sm" data-m="${m}">Забрать</button>`:'<button class="btn sm cyan" data-go="1">Перейти</button>'}</div></div>`}).join('')}</div>
      ${claimDock(ready)}`;
    $('.reward-body',o).scrollTop=scroll;
    $('.back',o).onclick=()=>{o.remove();refresh()};
    $('.claim-all',o).onclick=()=>claim(eligible());
    o.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>claim(eligible().filter(([m])=>m===+b.dataset.m)));
    o.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{o.remove();go('battle')});
  }
  render();
}
const FEATURES=[
  {n:'Кампания',bg:'forest',h:'volta',rw:{gold:1,gems:1,exp:1},need:0,go:()=>go('battle'),d:'Главный путь: этапы, боссы глав, рост АФК-дохода'},
  {n:'Храм призыва',bg:'tower',h:'glitch',rw:{tickets:1,urShard:1},need:0,go:()=>openSummon(),d:'Призыв героев, гарант UR на 60-м призыве'},
  {n:'Лагерь',bg:'camp',h:'murr',rw:{gold:1,exp:1},need:0,go:()=>go('camp'),d:'Добыча, пока тебя нет, до 12 часов'},
  {n:'Спрайты',bg:'cave',h:'astra',rw:{cores:1},need:0,go:()=>go('sprites'),d:'Компаньоны с навыками и альбомом бонусов'},
  {n:'Арена',bg:'arena',h:'pyro',rw:{gems:1,pxp:1},need:MODE_LOCK.arena,go:()=>openArena(),d:'5 боёв в день против отрядов под управлением ИИ'},
  {n:'Неоновый Разлом',bg:'cave',h:'nyx',rw:{gems:1,urShard:1},need:MODE_LOCK.rift,go:()=>openRift(),d:'Рогалик: 10 этажей и выбор баффов'},
  {n:'Босс гильдии',bg:'tower',h:'grom',rw:{guildCoins:1,gems:1},need:MODE_LOCK.guild,go:()=>openGuild(),d:'Босс и личный рекорд урона'},
  {n:'Курьерские заказы',bg:'city',h:'murr',rw:{gems:1,tickets:1},soon:1,d:'Задания-экспедиции с таймером'},
  {n:'Осколки Разлома',bg:'cave',h:'phoenix',rw:{urShard:1},soon:1,d:'Реликвии, которые надеваются на героя'},
  {n:'Башня Разлома',bg:'tower',h:'kairos',rw:{gems:1,cores:1},soon:1,d:'Сотни этажей и дни стихий'},
  {n:'Мировой босс',bg:'arena',h:'bastion',rw:{gems:1,urShard:1},soon:1,d:'Весь сервер бьёт одного босса'}];
function openFeatures(){S.seenFeat=S.stage;save();
  const o=el(`<div class="gacha fx2" style="background:radial-gradient(circle at 50% 10%,#6a3ad0,#1a0e48 70%)"></div>`);$('#app').appendChild(o);
  o.innerHTML=`<div class="row" style="padding:10px"><button class="btn sm gray back">← Назад</button></div><div class="ftitle">Превью функций</div>
  <div class="scroll" style="padding:0 10px 20px">${FEATURES.map((f,i)=>{const lock=f.soon||(f.need&&S.stage<=f.need);
    return`<div class="fcard ${lock?'lock':''}" style="background-image:url(art/bg_${f.bg}.webp)"><div class="frw">Основные награды ${Object.keys(f.rw).map(k=>`<span>${(RES[k]||{i:''}).i}</span>`).join('')}</div>
      <img src="${heroImg(f.h)}" alt=""><div class="fnm">${f.n}</div><div class="fd">${f.d}</div>
      <div class="fcond">${f.soon?`${ICON.svg('lock','ri')} Скоро в обновлении`:lock?`${ICON.svg('lock','ri')} Доступ после этапа ${stageName(f.need)}`:'Открыто'}</div>
      ${f.soon?'':`<button class="btn sm ${lock?'gray':'pink'} fgo" data-i="${i}">Перейти</button>`}</div>`}).join('')}</div>`;
  $('.back',o).onclick=()=>{o.remove();refresh()};
  o.querySelectorAll('.fgo').forEach(b=>b.onclick=()=>{const f=FEATURES[+b.dataset.i];if(f.need&&S.stage<=f.need){toast(`Пройди этап ${stageName(f.need)}`);return}o.remove();f.go()})}
function openElemCycle(){
  const order=Object.keys(ELEM);
  const pos=[[150,45],[253,130],[150,215],[47,130]];
  if($('.element-cycle-modal'))return;
  const arrows=order.map((key,i)=>{
    const [x,y]=pos[i],[u,v]=pos[(i+1)%order.length];
    const color=ELEM[key].c;
    return `<path d="M ${x+(u-x)*.30} ${y+(v-y)*.30} Q ${(x+u)/2+(x+u-300)*.32} ${(y+v)/2+(y+v-260)*.32} ${u-(u-x)*.32} ${v-(v-y)*.32}" stroke="${color}" marker-end="url(#element-arrow-${i})"/>`;
  }).join('');
  modal('Цикл стихий',`<div class="element-cycle">
    <svg viewBox="0 0 300 270" aria-hidden="true" focusable="false" fill="none" stroke-width="3" stroke-linecap="round">
      <defs>${order.map((e,i)=>`<marker id="element-arrow-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="${ELEM[e].c}"/></marker>`).join('')}</defs>
      <circle cx="150" cy="130" r="83" stroke="#ad78eb44" stroke-dasharray="2 6"/>${arrows}
    </svg>
    ${order.map((e,i)=>`<div class="element-node" style="--x:${pos[i][0]/3}%;--y:${pos[i][1]/2.7}%;--element:${ELEM[e].c}">${elementIcon(e)}<b>${ELEM[e].n}</b></div>`).join('')}
    <div class="element-advantage"><strong>+30%</strong><small>урона</small></div></div>
    <p class="element-caption">Стрелка ведёт к стихии, по которой наносится больше урона.</p>
    <div class="element-bonds" aria-label="Бонус атаки отряда">${[3,4,5].map((n,i)=>`<div><span>${n} ${n===5?'героев':'героя'} одной стихии</span><strong>АТК +${(i+1)*10}%</strong></div>`).join('')}</div>`,
    [{t:'Понятно',c:'gold'}],{className:'element-cycle-modal',keyboard:true});
}
function openFormation(){let filt='all';
  const o=el(`<div class="gacha fx2 form" style="background:url(art/bg_formation.webp) center top/cover"></div>`);$('#app').appendChild(o);
  const render=()=>{const team=S.team.filter(Boolean);const sorted=team.slice().sort((a,b)=>CLS[HMAP[b].cls].front-CLS[HMAP[a].cls].front);const nf=team.length<=2?team.length:Math.min(2,Math.ceil(team.length/2.5));const front=sorted.slice(0,nf),back=sorted.slice(nf);
    const syn={};team.forEach(id=>{const e=HMAP[id].el;syn[e]=(syn[e]||0)+1});const mx=Math.max(0,...Object.values(syn));const bonus=mx>=5?30:mx>=4?20:mx>=3?10:0;
    const unit=(id,cls)=>`<button type="button" class="fu ${cls}" data-id="${id}" aria-label="Убрать: ${HMAP[id].name}">
      <img class="formation-model" src="${miniatureSource(id)||heroImg(id)}" alt=""><span class="fl" style="--element:${ELEM[HMAP[id].el].c}">${S.heroes[id].lvl}</span></button>`;
    const owned=Object.keys(S.heroes).filter(id=>filt==='all'||HMAP[id].el===filt).sort((a,b)=>powerOf(heroStats(b))-powerOf(heroStats(a)));
    const scroll=$('.fgrid',o)?.scrollTop||0;
    o.innerHTML=`<div class="row formation-top"><button class="btn sm gray back">← Назад</button><span class="sp"></span><button class="btn sm cyan cyc">${ICON.svg('compass','ri')} Цикл стихий</button></div>
    <div class="fbonus"><div><b>Сила отряда</b><strong>${ICON.svg('sword','ri')} ${fmt(teamPower())}</strong></div>
      <div class="formation-synergy"><span>${bonus?'Бонус АТК +'+bonus+'%':'Бонус от 3 героев одной стихии'}</span>
        <div>${Object.entries(syn).map(([e,n])=>`<span class="element-count" aria-label="${ELEM[e].n}: ${n}">${ELEM[e].i}<b>${n}</b></span>`).join('')}</div></div></div>
    <div class="fstage"><div class="fring"></div><div class="frow back" aria-label="Тыл"><small class="formation-row-label">Тыл</small>${back.map(id=>unit(id,'b')).join('')}${Array(Math.max(0,3-back.length)).fill('<span class="fu empty" aria-label="Свободное место"><b>+</b></span>').join('')}</div><div class="frow front" aria-label="Фронт"><small class="formation-row-label">Фронт</small>${front.map(id=>unit(id,'f')).join('')}${Array(Math.max(0,2-front.length)).fill('<span class="fu empty" aria-label="Свободное место"><b>+</b></span>').join('')}</div></div>
    <div class="fpanel"><div class="fchips">${['all','fire','storm','void','light'].map(e=>`<button class="fch ${filt===e?'on':''}" data-e="${e}" aria-pressed="${filt===e}" style="${e!=='all'?'--c:'+ELEM[e].c:''}">${e==='all'?'Все':elementIcon(e)+ELEM[e].n}</button>`).join('')}</div>
      <div class="fgrid" aria-label="Герои для отряда">${owned.map(id=>{
        const hero=HMAP[id],selected=S.team.includes(id);
        return `<button type="button" class="fh ranked-formation ${selected?'in':''}" data-id="${id}" aria-pressed="${selected}"
          aria-label="${hero.name}, уровень ${S.heroes[id].lvl}" style="--element:${ELEM[hero.el].c}">
          <span class="formation-card-art"><img src="${miniatureSource(id)||heroImg(id)}" alt="" loading="lazy"></span>
          <span class="fl">${S.heroes[id].lvl}</span>${selected?`<span class="fin">${ICON.svg('check','ri')}</span>`:''}
          <span class="formation-card-caption"><b>${hero.name}</b>${HeroRank.badge(S.heroes[id].star)}</span></button>`;
      }).join('')||'<p class="formation-empty">Героев этой стихии пока нет</p>'}</div>
      <div class="row" style="gap:8px;margin-top:8px"><button class="btn cyan sp qk">Быстрый строй</button><button class="btn gold sp ok2">Готово</button></div></div>`;
    $('.fgrid',o).scrollTop=scroll;
    $('.back',o).onclick=$('.ok2',o).onclick=()=>{o.remove();refresh()};$('.cyc',o).onclick=openElemCycle;
    $('.qk',o).onclick=()=>{const best=Object.keys(S.heroes).sort((a,b)=>powerOf(heroStats(b))-powerOf(heroStats(a))).slice(0,5);S.team=[0,1,2,3,4].map(i=>best[i]||null);save();toast('Строй сохранён');render()};
    o.querySelectorAll('.fch').forEach(b=>b.onclick=()=>{filt=b.dataset.e;render()});
    o.querySelectorAll('.fu[data-id]').forEach(u=>u.onclick=()=>{const i=S.team.indexOf(u.dataset.id);if(i>=0){S.team[i]=null;save();render()}});
    o.querySelectorAll('.fh').forEach(h=>h.onclick=()=>{const id=h.dataset.id;const i=S.team.indexOf(id);if(i>=0)S.team[i]=null;else{const e=S.team.findIndex(x=>!x);if(e>=0)S.team[e]=id;else if(S.team.length<5)S.team.push(id);else{toast('Отряд полон: убери героя со сцены');return}}SFX.click();save();render()})};render()}
async function boot(){
  HEROES.forEach(({id})=>{ART.override('h:'+id,miniatureSource(id));ART.override('hb:'+id,miniatureSource(id,'back'))});
  Object.entries(ART_FILES.enemy).forEach(([id,k])=>ART.enemyOverride(id,'art/enemy_'+id+'.webp',k));Object.entries(ART_FILES.sprite).forEach(([id,k])=>ART.override('s:'+id,'art/sprite_'+id+'.webp',k));
  const session=await NeonAccounts.restore();
  load();if(!S.giftAwk){S.giftAwk=1;S.awk=(S.awk||0)+40;save()}if(!S.giftItems){S.giftItems=1;const I=inv();I.imp0=(I.imp0||0)+2;I.chip0=(I.chip0||0)+3;I.rs0=(I.rs0||0)+10;I.rs1=(I.rs1||0)+10;save()}if(!S.giftSilas){S.giftSilas=1;if(!S.heroes.silas)S.heroes.silas={lvl:10,star:HeroRank.starter,shards:0,gear:{}};save()}renderShell();
  const L=el(`<div class="loading title2"><div class="title-world" aria-hidden="true"></div><div class="title-shade" aria-hidden="true"></div><canvas class="tcv" aria-hidden="true"></canvas><div class="title-transition" aria-hidden="true"></div><div class="logo"><b>НЕОНОВЫЙ<br>РАЗЛОМ</b><span class="shn" aria-hidden="true">НЕОНОВЫЙ<br>РАЗЛОМ</span><small>4096 ПРИЗЫВОВ</small></div><button class="btn gold tbtn">Играть</button></div>`);
  $('#app').appendChild(L);
  const stopTitle=TitleChase.start($('.tcv',L),$('.title-world',L),$('.title-transition',L));
  const prepare=Promise.all([LOC.loadBgs(['city']),...S.team.filter(Boolean).flatMap(id=>[RIG.load(id),RIG.load(id+'_b')])]);
  Promise.race([prepare,new Promise(resolve=>setTimeout(resolve,1800))]).then(()=>{
    LOC.loadBgs();
    HEROES.forEach(({id})=>RIG.load(id));
  });
  HEROES.forEach(h=>{ART.get('h:'+h.id,()=>ART.hero(h));ART.get('hb:'+h.id,()=>ART.heroBack(h))});
  SPRITES.forEach(s=>ART.get('s:'+s.id,()=>ART.sprite(s)));
  MON.forEach(m=>[...Object.values(ECOL),'#ff2a4a'].forEach(c=>ART.get('m:'+m.t+c,()=>ART.monster(m.t,c))));
  const play=$('button',L);
  const enter=()=>{
    L.remove();go('city');
    if(saveNotice||session?.error)toast(saveNotice||session.error);
    if(!S.tut2){S.tut=1;S.tut2=0;save();setTimeout(()=>TUT.start(),400)}
    else if(S.login.pending)openLogin();
  };
  play.onclick=async()=>{
    play.disabled=true;
    SFX.click();
    stopTitle();
    await Promise.race([prepare,new Promise(resolve=>setTimeout(resolve,1800))]);
    if(!S.nickLocked||NeonAccounts.active&&!NeonAccounts.active.nickname)openIdentity(enter);
    else enter();
  };
  window.addEventListener('neon-save-conflict',()=>toast('Прогресс на сервере обновился. Локальная копия сохранена.'));
  if(NeonAccounts.active?.nickname&&sessionStorage.getItem('neon_auto_enter')==='1'){
    sessionStorage.removeItem('neon_auto_enter');play.click();
  }

}
window.addEventListener('DOMContentLoaded',()=>{
  if(!allowGameWindow())return;
  if('serviceWorker' in navigator)navigator.serviceWorker.register('offline-worker.js').catch(()=>{});
  boot();
});
// ---- replace leftover emoji with painted SVG icons everywhere in the UI ----
(()=>{const M={'🪙':'coin','💎':'gem','📘':'book','🎫':'ticket','🔷':'crystal','💠':'crystal','🏅':'medal','🌟':'shard','🎒':'bag','⭐':'star','🎁':'gift','🏆':'trophy','👑':'crown','🔒':'lock','✅':'check','🏁':'star','🆓':'free','🔥':'fire','⚡':'bolt','🌀':'vortex','✦':'light','⚔':'battle','🛡':'shield','🔮':'orb','🎯':'target','✚':'heal','❤':'heart','🩸':'drop','✨':'assistant','💾':'disk','💨':'wind','🌵':'thorns','🗡':'sword','🥋':'armor','⛑':'helmet','👢':'boot','💫':'stun','💔':'broken','⏫':'up','⏬':'down','⏭':'skip','💳':'card','🏰':'city','🏟':'arena','🔄':'refresh','🐱':'cat','👤':'user','👹':'demon','🕳':'hole','✔':'check','☀':'sun','♥':'heart','💬':'quests'};
  const re=new RegExp('('+Object.keys(M).join('|')+')️?','g');
  function fix(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];let n;while(n=w.nextNode()){re.lastIndex=0;if(re.test(n.nodeValue))list.push(n)}
    for(const t of list){const p=t.parentNode;if(!p||p.closest&&p.closest('svg,textarea,input,select,[contenteditable],.chat-body,.chat-line,.chat-message,.emo'))continue;const sp=document.createElement('span');sp.className='emo';
      sp.innerHTML=t.nodeValue.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(re,(m,e)=>ICON.svg(M[e],'ri'));p.replaceChild(sp,t)}}
  const start=()=>{const a=document.getElementById('app')||document.body;fix(a);new MutationObserver(ms=>{for(const m of ms)for(const nd of m.addedNodes){if(nd.nodeType===1)fix(nd);else if(nd.nodeType===3&&nd.parentNode)fix(nd.parentNode)}}).observe(document.body,{childList:true,subtree:true,characterData:false})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();
