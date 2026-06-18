// sticky header border
const header=document.querySelector('header');
if(header){addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>10));}
// mobile menu
const burger=document.getElementById('burger'),links=document.getElementById('navlinks');
if(burger&&links){
  burger.addEventListener('click',()=>links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
}
// reveal on scroll
const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
