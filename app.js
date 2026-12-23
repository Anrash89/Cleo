const menu=document.querySelector('nav'), toggle=document.querySelector('#burger')
function showMenu(open){
 menu.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
}
document.addEventListener('click',e=>showMenu(toggle.contains(e.target)&&!menu.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){showMenu(false);toggle.focus()}})
document.querySelectorAll('.gallery').forEach(box=>{
 const slides=[...box.querySelectorAll('img')],buttons=box.querySelectorAll('button')
 let current=0,start
 function move(step){
  current=(current+step+slides.length)%slides.length
  slides.forEach((s,i)=>{s.classList.toggle('active',i===current);s.setAttribute('aria-hidden',i!==current)})
  box.querySelector('span').textContent='0'+(current+1)+' / 0'+slides.length
 }
 move(0)
 buttons.forEach((b,i)=>b.onclick=()=>move(i?1:-1))
 box.ontouchstart=e=>start=e.touches[0].clientX
 box.ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>50)move(Math.sign(dx))}
})
const filters=document.querySelectorAll('.filters button')
filters.forEach((btn,i)=>btn.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',b===btn))
 document.querySelectorAll('.product').forEach(el=>el.hidden=!!i&&!el.classList.contains('cat'+i))
})
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('reveal');observer.unobserve(target)}
}))
document.querySelectorAll('section,footer').forEach(el=>observer.observe(el))
