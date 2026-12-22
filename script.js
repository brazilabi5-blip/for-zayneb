const btn = document.getElementById('openBtn');
const letter = document.getElementById('letter');
btn.addEventListener('click', () => {
  const opened = letter.classList.toggle('show');
  letter.setAttribute('aria-hidden', String(!opened));
  btn.innerHTML = opened ? 'Close your little letter <span>♡</span>' : 'Open your little letter <span>↗</span>';
  if (opened) letter.scrollIntoView({behavior:'smooth', block:'center'});
});
const petals = document.getElementById('petals');
function makePetal(){
  const p=document.createElement('span');
  p.className='petal';
  p.textContent=Math.random()>.45?'✿':'❀';
  p.style.left=Math.random()*100+'vw';
  p.style.fontSize=(10+Math.random()*13)+'px';
  p.style.setProperty('--drift',(Math.random()*160-80)+'px');
  p.style.animationDuration=(8+Math.random()*8)+'s';
  petals.appendChild(p);
  setTimeout(()=>p.remove(),17000);
}
for(let i=0;i<12;i++) setTimeout(makePetal,i*450);
setInterval(makePetal,900);
