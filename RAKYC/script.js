// default members used as a fallback when `members.json` can't be loaded
const defaultMembers = [
  { id:1, name:'Aisha Karim', role:'Chairperson', desc:'Leads council strategy and community outreach.' },
  { id:2, name:'Bilal Rahman', role:'Vice Chair', desc:'Oversees policy and events coordination.' },
  { id:3, name:'Carla Mendes', role:'Secretary', desc:'Manages records, minutes, and communications.' },
  { id:4, name:'Daniel Okoye', role:'Treasurer', desc:'Responsible for budgets and financial planning.' },
  { id:5, name:'Elena Petrova', role:'Public Affairs', desc:'Handles press, community relations, and outreach.' },
  { id:6, name:'Farid Alami', role:'Technical Lead', desc:'Advises on IT, data, and technical infrastructure.' },
  { id:7, name:'Greta Lund', role:'Education', desc:'Drives educational programs and partnerships.' },
  { id:8, name:'Hiro Tanaka', role:'Urban Planning', desc:'Coordinates planning and local development input.' },
  { id:9, name:'Imaan Suleiman', role:'Health & Welfare', desc:'Focuses on public health initiatives and support.' },
  { id:10, name:'Jonas Meyer', role:'Sustainability', desc:'Leads sustainability and environmental policy efforts.' }
];

function el(tag, attrs={}, ...children){
  const n=document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>{ if(k==='class') n.className=v; else if(k.startsWith('data-')) n.setAttribute(k,v); else n[k]=v; });
  children.flat().forEach(c=>{ if(typeof c==='string') n.appendChild(document.createTextNode(c)); else if(c) n.appendChild(c); });
  return n;
}

const container = document.getElementById('members');

// try to load external members.json, fallback to defaultMembers
function loadMembers(){
  return fetch('members.json')
    .then(r=>{ if(!r.ok) throw new Error('no members.json'); return r.json(); })
    .catch(err=>{
      console.warn('Could not load members.json, using defaults.', err);
      return defaultMembers;
    });
}

function renderMembers(members){
  container.innerHTML = '';
  members.forEach(m=>{
    const card = el('article',{class:'card',tabIndex:0,'data-id':m.id},
      makeAvatar(m,'small'),
      el('div',{class:'info'}, el('h3',{},m.name), el('div',{class:'role'},m.role), el('p',{},m.desc))
    );

    card.addEventListener('click',()=>openModal(m));
    card.addEventListener('keypress',(e)=>{ if(e.key==='Enter') openModal(m); });
    container.appendChild(card);
  });
}

// helper to create a colored avatar using initials (no external images)
const colors = ['#f97316','#2563eb','#ec4899','#16a34a','#0ea5a0','#7c3aed','#fb923c','#0284c7','#ef4444','#06b6d4'];

function makeAvatar(member, size = 'small'){
  const initials = member.name.split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase();
  const wrapper = document.createElement('div');
  wrapper.className = size === 'small' ? 'avatar' : 'avatar-large';
  const bg = colors[(member.id - 1) % colors.length];
  wrapper.style.background = bg;
  wrapper.style.display = 'flex';
  wrapper.style.alignItems = 'center';
  wrapper.style.justifyContent = 'center';
  wrapper.style.color = '#fff';
  wrapper.style.fontWeight = '700';
  wrapper.style.fontFamily = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial';
  if(size === 'small'){
    wrapper.style.width = '74px';
    wrapper.style.height = '74px';
    wrapper.style.borderRadius = '10px';
    wrapper.style.flexShrink = '0';
    wrapper.style.fontSize = '22px';
  } else {
    wrapper.style.width = '120px';
    wrapper.style.height = '120px';
    wrapper.style.borderRadius = '14px';
    wrapper.style.fontSize = '42px';
  }
  if(member.photo){
    const img = document.createElement('img');
    img.src = member.photo;
    img.alt = member.name;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.borderRadius = size === 'small' ? '10px' : '14px';
  // improve performance and mobile behavior
  img.loading = 'lazy';
  img.decoding = 'async';
    img.onerror = ()=>{ wrapper.textContent = initials; wrapper.setAttribute('aria-hidden','true'); };
    wrapper.appendChild(img);
    return wrapper;
  }

  wrapper.setAttribute('aria-hidden','true');
  wrapper.textContent = initials;
  return wrapper;
}

// initialize
loadMembers().then(renderMembers);

function openModal(member){
  const backdrop = el('div',{class:'modal-backdrop'});
  const modal = el('div',{class:'modal'},
    el('button',{class:'close','aria-label':'close'}, '×'),
    el('div',{class:'modal-body'},
      makeAvatar(member,'large'),
      el('div',{}, el('h2',{},member.name), el('div',{class:'role'},member.role), el('p',{},member.desc), el('p',{}, el('a',{href:`member-${member.id}.html`}, 'View profile')))
    )
  );
  backdrop.appendChild(modal);
  document.body.appendChild(backdrop);
  modal.querySelector('.close').addEventListener('click',()=>backdrop.remove());
  backdrop.addEventListener('click',(e)=>{ if(e.target===backdrop) backdrop.remove(); });
}

// accessibility: close with ESC
window.addEventListener('keydown',(e)=>{ if(e.key==='Escape'){ const b=document.querySelector('.modal-backdrop'); if(b) b.remove(); }});
