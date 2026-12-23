const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const el = (tag, text, style) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (style) node.className = style;
  return node;
};
const modal = $('dialog');
function officialSite(project, label) {
  const link = el('a', label, 'official');
  link.href = project.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', '访问 Lawrence 中文官网（新窗口）');
  return link;
}
function screenGallery(screens) {
  const gallery = el('div',null,'screens');
  const preview = new Image();
  const controls = el('div',null,'screen-picker');
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','切换小程序截图');
  for (const [name,src,alt] of screens) {
    const button = el('button',name);
    button.onclick = () => {
      preview.src = src;
      preview.alt = name + '，' + alt;
      for (const option of controls.children) {
        option.setAttribute('aria-pressed',String(option === button));
      }
    };
    controls.append(button);
  }
  controls.firstChild.click();
  gallery.append(preview,controls);
  return gallery;
}
function showProject(project) {
  const body = $('article');
  body.replaceChildren(el('span',project.sample ? '示例项目 · 作品占位' : project.category,'desc'));
  const title = el('h2',project.title);
  title.id = 'detail-title';
  const image = project.screens ? screenGallery(project.screens) : new Image();
  if (!project.screens) {
    image.src = project.image;
    image.alt = project.imageAlt || '';
  }
  modal.classList.toggle('spotlight', !project.sample);
  if (!project.sample) {
    const details = el('div',null,'product-copy');
    const features = el('dl',null,'features');
    for (const [name,paragraph] of project.sections) {
      const row = el('div');
      row.append(el('dt',name),el('dd',paragraph));
      features.append(row);
    }
    details.append(body.firstChild,title,el('p',project.intro,'summary'),features);
    if (project.url) details.append(officialSite(project,'访问 Lawrence 官网'));
    body.append(image,details);
  } else {
    body.append(title,image);
    for(const [name,paragraph] of project.sections) body.append(el('h3',name),el('p',paragraph));
  }
  modal.showModal();
  modal.scrollTop = 0;
}
$('.close').onclick = () => modal.close();
modal.onclick = event => {if(event.target === modal) modal.close()};
for (const project of projects) {
  const card = el('button',null,'card');
  const thumb = el('span',null,'thumb');
  const image = new Image();
  image.alt = '';
  image.src = project.image;
  thumb.append(image);
  if (project.wordmark) {
    const mark = el('span',project.title,'wordmark');
    mark.setAttribute('aria-hidden','true');
    mark.append(el('small',project.wordmark));
    thumb.append(mark);
  }
  const text = el('span');
  text.append(el('span',project.title,'title'),el('span',project.category + (project.sample?' · 示例项目':''),'desc'));
  card.append(thumb,text);
  card.setAttribute('aria-haspopup','dialog');
  card.onclick = () => showProject(project);
  const item = el('div',null,'project-item');
  item.append(card);
  if (project.url) {
    item.classList.add('published');
    item.append(officialSite(project,'访问官网'));
  }
  $('#cards').append(item);
}
const views = all('[data-view]');
views.forEach(btn => btn.onclick = () => {
  views.forEach(item => item.setAttribute('aria-pressed', String(btn === item)));
  $('#cards').classList.toggle('list', btn.dataset.view==='list');
});
const root = document.documentElement;
function updateLabel(){
  $('#theme').setAttribute('aria-label', root.dataset.theme==='dark'?'切换到浅色模式':'切换到深色模式');
}
updateLabel();
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme==='dark'?'light':'dark';
  try {localStorage.theme = root.dataset.theme} catch {}
  updateLabel();
};
function menu(open) {
  $('nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
}
$('#menu').onclick = () => menu(!$('nav').classList.contains('open'));
document.addEventListener('click', e => {if(!e.target.closest('#menu')) menu(false)});
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && $('nav').classList.contains('open')) {menu(false);$('#menu').focus()}
});
const links = all('nav a');
function refresh(){
  const last = window.scrollY + window.innerHeight >= root.scrollHeight - 3;
  const active = last ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top <= 150).at(-1) || links[0];
  links.forEach(a => {
    if (a === active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',refresh,{passive:true});
window.addEventListener('resize',refresh);
window.addEventListener('load',refresh);

const lineArt = {
  split:'<rect x="9" y="2" width="6" height="6" rx="2"/><path d="M12 8v4M5 16v-4h14v4"/><rect x="2" y="16" width="6" height="6" rx="2"/><rect x="16" y="16" width="6" height="6" rx="2"/>',
  book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M5.5 9l3 .5m7 0 3-.5"/>',
  ref:'<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-7-7V9h7M8 13v2h2l-2 3m6-5v2h2l-2 3"/>',
  file:'<path d="M14 3H5v18h14V8l-5-5v5h5M9 12h6m-6 4h4"/>',
  person:'<use href="#person"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  chat:'<path d="M21 11a9 9 0 0 1-12 8.5L3 22l1.5-6A9 9 0 1 1 21 11ZM8 10h8m-8 4h5"/>',
  loop:'<path d="M3 4v6h6m12 10v-6h-6M3 10a9.2 9.2 0 0 1 17-3m1 7a9.2 9.2 0 0 1-17 3"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'
};
function showScene(index) {
  const [name,...stages] = examples[index];
  all('#scenes button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  const flow = $('#workflow');
  flow.setAttribute('aria-label',name+'工作流示例');
  flow.replaceChildren(...stages.map(([action,tech,icon],i)=>{
    const item=el('li');
    const badge=el('span',null,'flow-icon');
    badge.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+lineArt[icon]+'</svg>';
    item.style.setProperty('--delay',i*95+'ms');
    item.append(badge,el('b',action),el('span',tech,'tech'));
    return item;
  }));
}
examples.forEach(([name],i)=>{
  const button = el('button',name);
  button.setAttribute('aria-controls','workflow');
  button.onclick=()=>showScene(i);
  $('#scenes').append(button);
});
showScene(0);
