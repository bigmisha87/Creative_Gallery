(() => {
  function update(){
    const dark=document.documentElement.dataset.theme==='dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.setAttribute('aria-label',dark?'מעבר למצב בהיר':'מעבר למצב כהה');b.setAttribute('aria-pressed',String(dark));b.innerHTML=`<span aria-hidden="true">${dark?'☀':'☾'}</span><span>${dark?'מצב בהיר':'מצב כהה'}</span>`;});
    const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=dark?'#151719':'#f4f5f6';
  }
  document.addEventListener('click',e=>{if(!e.target.closest('[data-theme-toggle]'))return;const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('misha-atlas-theme',theme);}catch{}update();});
  update();
})();
