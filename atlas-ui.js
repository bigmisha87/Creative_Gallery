(() => {
  'use strict';
  const header=document.querySelector('.site-header');
  if(!header)return;
  const progress=document.createElement('span');
  progress.className='page-progress';progress.setAttribute('aria-hidden','true');header.append(progress);
  const top=document.createElement('button');
  top.className='scroll-top';top.type='button';top.textContent='↑';top.title='חזרה לראש העמוד';top.setAttribute('aria-label','חזרה לראש העמוד');
  top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  document.body.append(top);
  new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',header.offsetHeight+'px')).observe(header);
  let frame;
  function paint(){
    frame=null;const distance=document.documentElement.scrollHeight-innerHeight;
    progress.style.width=(distance>0?Math.min(100,100*scrollY/distance):0)+'%';
    header.classList.toggle('is-scrolled',scrollY>12);top.classList.toggle('is-visible',scrollY>700);
  }
  addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(paint);},{passive:true});
  addEventListener('resize',paint);paint();
})();
