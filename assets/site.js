
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
document.querySelectorAll('[data-parallax]').forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translateY(${r.top*parseFloat(el.dataset.parallax)}px)`})},{passive:true});
const glow=document.getElementById('glow');
addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';
document.querySelectorAll('.card,.stat').forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')})},{passive:true});
const lb=document.getElementById('lightbox');
document.querySelectorAll('.gallery figure,.zoom').forEach(f=>f.addEventListener('click',()=>{lb.querySelector('img').src=f.querySelector('img').src;lb.classList.add('open')}));
lb.addEventListener('click',()=>lb.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
const navItem=document.querySelector('.nav-item.has-dropdown');
if(navItem){const navLink=navItem.querySelector(':scope > a');
const closeNav=()=>{navItem.classList.remove('open');navLink.setAttribute('aria-expanded','false')};
navLink.addEventListener('click',e=>{const touchNav=matchMedia('(hover:none),(pointer:coarse)').matches||innerWidth<=700;
if(touchNav&&!navItem.classList.contains('open')){e.preventDefault();navItem.classList.add('open');navLink.setAttribute('aria-expanded','true')}});
document.addEventListener('click',e=>{if(!navItem.contains(e.target))closeNav()});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeNav();navLink.focus()}});
navItem.querySelectorAll('.nav-menu a').forEach(a=>a.addEventListener('click',closeNav));}



