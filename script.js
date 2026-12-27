
const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');menu?.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
const slides=[...document.querySelectorAll('.slide')];let current=0;function showSlide(n){if(!slides.length)return;current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==current);document.getElementById('slide-count').textContent=(current+1)+' / '+slides.length}document.getElementById('prev')?.addEventListener('click',()=>showSlide(current-1));document.getElementById('next')?.addEventListener('click',()=>showSlide(current+1));
const viewer=document.getElementById('viewer');document.querySelectorAll('.zoom').forEach(a=>a.addEventListener('click',e=>{if(!viewer?.showModal)return;e.preventDefault();let im=a.querySelector('img');viewer.querySelector('img').src=a.href;viewer.querySelector('img').alt=im.alt;viewer.querySelector('p').textContent=im.alt;viewer.showModal()}));viewer?.querySelector('button')?.addEventListener('click',()=>viewer.close());viewer?.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{let key=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.workcard').forEach(c=>{c.hidden=key!=='all'&&!c.dataset.category.split(' ').includes(key)});document.getElementById('project-count').textContent=document.querySelectorAll('.workcard:not([hidden])').length+' projects'}));

window.addEventListener("message", event=>{
  if(window.parent===window || event.source!==window.parent || event.data?.kind!=="portfolio-theme-preview")return;
  const values=event.data.values;
  if(!values||typeof values!=="object")return;
  for(const [key,value] of Object.entries(values)){
    if(/^(font|size|line|weight|label|subtitle|content|section|card|nav|heading|hero|on-dark|paper|cream|ink|muted|blue|navy|teal|focus|accent|button|control|soft|metric|tag|play|footer|backdrop|pipeline|filter|resume|shadow|link)[a-z0-9-]*$/.test(key)&&typeof value==="string"&&value.length<250&&!/[;{}]/.test(value)){
      document.documentElement.style.setProperty("--"+key,value);
    }
  }
});
