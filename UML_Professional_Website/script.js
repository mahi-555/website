const tabs=[...document.querySelectorAll('.tab')];
const panels=[...document.querySelectorAll('.diagram-panel')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.classList.toggle('active',t===tab));
  panels.forEach(p=>p.classList.toggle('active',p.id===`panel-${tab.dataset.tab}`));
}));
const menu=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
window.addEventListener('scroll',()=>{
 const max=document.documentElement.scrollHeight-window.innerHeight;
 document.getElementById('progress').style.width=(max>0?window.scrollY/max*100:0)+'%';
});
const modal=document.getElementById('diagramModal');
const modalContent=document.getElementById('modalContent');
document.querySelectorAll('[data-expand]').forEach(btn=>btn.addEventListener('click',()=>{
 const panel=document.getElementById('panel-'+btn.dataset.expand);
 const visual=panel.querySelector('.diagram-visual').cloneNode(true);
 visual.querySelector('.expand')?.remove();
 modalContent.innerHTML='';
 modalContent.appendChild(visual);
 modal.classList.add('open');
 modal.setAttribute('aria-hidden','false');
}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modalContent.innerHTML='';}
document.getElementById('modalClose').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});