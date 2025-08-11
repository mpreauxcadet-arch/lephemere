// Menu mobile
function toggleMenu(){
  const nav=document.querySelector('header nav');
  if(!nav) return;
  const ds=getComputedStyle(nav).display;
  nav.style.display = ds==='none' ? 'block' : 'none';
}

// Révélation au scroll
(function(){
  const els=[...document.querySelectorAll('.reveal')];
  if(!els.length || !('IntersectionObserver' in window)) return;
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } });
  },{threshold:.12});
  els.forEach(el=>io.observe(el));
})();

// Carousel minimal (auto + swipe)
(function(){
  document.querySelectorAll('[data-carousel]').forEach(root=>{
    const track=root.querySelector('.track');
    const slides=[...root.querySelectorAll('.slide')];
    const prev=root.querySelector('.prev');
    const next=root.querySelector('.next');
    const dots=root.querySelector('.dots');
    let i=0, timer=null;

    // dots
    slides.forEach((_,idx)=>{
      const b=document.createElement('button');
      b.className='dot'+(idx===0?' active':''); b.setAttribute('aria-label','Aller à la diapositive '+(idx+1));
      b.addEventListener('click',()=>go(idx,true));
      dots.appendChild(b);
    });

    const update=()=>{ track.style.transform=`translateX(-${i*100}%)`; dots.querySelectorAll('.dot').forEach((d,idx)=>d.classList.toggle('active',idx===i)); };
    const go=(n,manual=false)=>{ i=(n+slides.length)%slides.length; update(); if(manual) restart(); };
    const nextFn=()=>go(i+1); const prevFn=()=>go(i-1);

    function start(){ timer=setInterval(nextFn, 4000); }
    function stop(){ clearInterval(timer); timer=null; }
    function restart(){ stop(); start(); }

    next.addEventListener('click', ()=>go(i+1,true));
    prev.addEventListener('click', ()=>go(i-1,true));
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);

    // Swipe
    let x0=null;
    root.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
    root.addEventListener('touchend',e=>{
      if(x0===null) return;
      const dx=e.changedTouches[0].clientX - x0;
      if(Math.abs(dx)>40){ dx<0 ? nextFn() : prevFn(); restart(); }
      x0=null;
    });

    update(); start();
  });
})();