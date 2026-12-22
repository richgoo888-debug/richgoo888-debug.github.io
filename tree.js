(() => {
  const garden = $('.garden');
  const heights = [500,370,240,110];
  const icons = [
    '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M2 21h20M10 8l-3 3 3 3m4-6 3 3-3 3"/>',
    '<path d="M12 2 2.8 7v10l9.2 5 9.2-5V7L12 2ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
    '<path d="M10 3Q10.7 11.3 19 12Q10.7 12.7 10 21Q9.3 12.7 1 12Q9.3 11.3 10 3ZM19 2v6m-3-3h6m-2 12v4m-2-2h4"/>',
    '<path d="M12 3v17m-5 1h10M3 7l9-2 9 2M5 7l-3.5 8h7L5 7Zm14 0-3.5 8h7L19 7ZM2 15q3 5 6 0m8 0q3 5 6 0"/>'
  ];
  journey.forEach(([year,role,detail],i) => {
    const stage = el('li',null,'stage');
    stage.style.setProperty('--y',heights[i]/6+'%');
    stage.style.setProperty('--start',480+i*510+'ms');
    const emblem = el('span',null,'emblem');
    emblem.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[i]+'</svg>';
    stage.append(emblem,el('div',year,'year'),el('h3',role),el('p',detail));
    $('#entries').append(stage);
  });

  // Curves are split at forks, so each branch starts growing as the stem reaches it.
  const line = (d,w,start,duration) =>
    '<path class="draw" pathLength="1" d="'+d+'" stroke-width="'+w+'" style="--start:'+start+'ms;--duration:'+duration+'ms"/>';
  const bud = (x,y,angle,size,start,shape) =>
    '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+size+')"><g class="bud" style="--start:'+start+'ms">'+shape+'</g></g>';
  function leaf(x,y,a,k,t,pale=false){
    return bud(x,y,a,k,t,'<path class="leaf '+(pale?'pale':'')+'" d="M0 0Q-30 -23 0 -60Q30 -24 0 0Z"/><path class="leaf-vein" d="M0 0Q-4 -13 1 -38"/>');
  }
  const star = (x,y,k,t) => bud(x,y,0,k,t,'<path class="twinkle" d="M0 -15Q1 -2 13 0Q2 2 0 15Q-2 2 -13 0Q-1 -2 0 -15Z"/>');
  const flower = (x,y,k) => bud(x,y,-11,k,2250,'<path class="solid" d="M-10 -18C-10 -38 12 -36 10 -18C26 -32 40 -9 20 -5C42 -1 31 24 15 13C22 33 -4 39 -5 18C-15 38 -36 21 -19 9C-41 13 -39 -16 -18 -10C-35 -27 -14 -34 -10 -18Z"/><path stroke="var(--bg)" stroke-width="3.8" d="M-6 -6v3M6 -6v3M-9 4Q0 15 9 4"/>');
  function tree(small) {
    const curves = small ? [
      'M30 576Q35 558 30 532','M30 532C12 484 46 449 30 404',
      'M30 404C9 345 49 327 30 274','M30 274C12 218 46 189 30 144','M30 144Q16 100 35 46'
    ] : [
      'M220 574Q202 552 212 524','M212 524C228 471 260 460 231 405',
      'M231 405C198 348 179 344 212 276','M212 276C244 211 254 205 228 153','M228 153Q203 107 220 45'
    ];
    const branches = small ? heights.map(y => 'M30 '+(y+(y===500?32:34))+' Q35 '+y+' 81 '+y) : [
      'M212 524C180 468 109 516 34 500',
      'M231 405C282 339 349 390 406 370',
      'M212 276C179 216 97 260 34 240',
      'M228 153C274 84 340 139 406 110'
    ];
    const stem = curves.map((c,i)=>line(c,small?5.5-i*.65:12-i*1.9,[0,250,760,1270,1780][i],i===0?260:540)).join('');
    const arms = branches.map((c,i)=>line(c,small?2.9:5.3-i*.6,215+i*510,360)).join('');
    const base = small ? line('M4 578Q29 572 60 578',3,0,170) :
      line('M122 578Q203 568 310 577M170 589l44 -2M250 588l12 1',4,0,260)+
      line('M176 573Q202 570 213 548M264 574Q230 572 214 546',6,110,200);
    let foliage = '';
    if (!small) {
      foliage = [
        leaf(166,573,-45,.66,150,true),leaf(166,573,7,.42,90),leaf(282,573,40,.58,170),
        leaf(154,497,-35,1.12,365),leaf(152,497,-84,.78,420,true),
        leaf(115,503,-126,.63,470),leaf(230,484,49,1.26,550,true),
        leaf(282,374,34,1.17,870),leaf(285,374,81,.68,960,true),
        leaf(355,376,32,.62,990),leaf(326,373,125,.85,1050,true),
        leaf(214,377,-64,1.36,1030),leaf(197,341,-25,.72,1160,true),
        leaf(179,247,-22,1.16,1390,true),leaf(146,243,-56,1.06,1450),
        leaf(102,246,-27,.65,1520,true),leaf(127,246,-129,.75,1540),
        leaf(241,213,51,1.3,1550),leaf(238,217,96,.74,1600,true),
        leaf(287,116,22,.91,1920,true),leaf(296,116,58,.91,1980),
        leaf(349,119,121,.62,2050,true),leaf(212,112,-52,1.28,2040),
        leaf(213,115,-94,.77,2080,true),leaf(213,78,41,.73,2150),
        star(323,486,1,600),star(97,397,.76,1170),star(346,257,1.1,1600),
        star(55,180,.62,1610),star(117,114,1,2060),star(274,32,.61,2310),
        flower(220,42,1.08)
      ].join('');
    } else {
      foliage = heights.map((y,i)=> [
        leaf(29,y+18,-34,.74,295+i*510,i%2===0),
        leaf(49,y+6,22,.54,415+i*510),
        leaf(29,y-44,49,.66,505+i*510,true),
        star(75,y-61,.48,510+i*510)
      ].join('')).join('')+flower(35,35,.77);
    }
    return '<svg aria-hidden="true" class="tree '+(small?'small':'wide')+'" viewBox="0 0 '+(small?100:440)+' 600" preserveAspectRatio="none">'+base+stem+arms+foliage+'</svg>';
  }
  garden.insertAdjacentHTML('afterbegin',tree(false)+tree(true));
  function grow(){
    garden.classList.remove('growing');
    void garden.offsetWidth;
    garden.classList.add('growing');
  }
  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        observer.disconnect();
        grow();
      }
    },{threshold:0.28});
    observer.observe(garden);
  }
  $('#replay').onclick = grow;
})();
