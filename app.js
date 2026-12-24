(()=>{const d=document,$$=s=>[...d.querySelectorAll(s)];d.documentElement.classList.add('js');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=id=>{$$('.ph').forEach(p=>p.classList.toggle('cur',p.id===id))};
show(['accueil','travaux','moi'].includes(location.hash.slice(1))?location.hash.slice(1):'accueil');
const jump=id=>setTimeout(()=>d.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'}),60);
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show(a.dataset.go);if(a.dataset.to)jump(a.dataset.to)}));
$$('.chips button').forEach(b=>b.addEventListener('click',()=>jump(b.dataset.to)));
const intro=d.getElementById('intro'),done=()=>{intro.classList.add('out');reveal()};
let started=false;function reveal(){if(started)return;started=true;
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){e.target.style.transitionDelay=Math.min(i*70,350)+'ms';e.target.classList.add('see');io.unobserve(e.target)}}));$$('.r').forEach(x=>io.observe(x))}
intro.addEventListener('click',done);setTimeout(done,still?0:2400);
const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)v.play().catch(()=>{});else{v.pause();v.muted=true;v.parentNode.classList.remove('son')}}),{threshold:.35});
$$('video').forEach(v=>vo.observe(v));
$$('.v').forEach(b=>b.addEventListener('click',()=>{const v=b.querySelector('video'),on=v.muted;$$('.v').forEach(o=>{o.querySelector('video').muted=true;o.classList.remove('son')});v.muted=!on;if(on){b.classList.add('son');v.currentTime=0}v.play()}))})();

(()=>{const h=document.documentElement,b=document.getElementById('theme'),m=document.querySelector('meta[name=theme-color]');
const paint=()=>{const on=h.dataset.theme==='dark';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Activer le mode clair':'Activer le mode sombre');m.content=on?'#0b111d':'#f6f7f9'};
b.addEventListener('click',()=>{const t=h.dataset.theme==='dark'?'light':'dark';h.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}paint()});paint()})();

(()=>{const d=document.createElement('dialog');d.className='zoom';d.innerHTML='<img alt="">';document.body.append(d);const i=d.firstChild;
d.addEventListener('click',()=>d.close());document.querySelectorAll('.ds .d img').forEach(m=>m.parentNode.addEventListener('click',()=>{i.src=m.src;i.alt=m.alt;d.showModal()}))})();
