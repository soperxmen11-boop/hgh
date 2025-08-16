
// KPCount: 3..2..1 overlay countdown — safe, optional
(function(){
  const KEY='kids_countdown_enabled';
  function isEnabled(){ try{return localStorage.getItem(KEY)==='1'}catch(e){return false} }
  function setEnabled(v){ try{localStorage.setItem(KEY, v?'1':'0')}catch(e){} }

  function ensureLayer(){
    let el = document.getElementById('kp-countdown');
    if(el) return el;
    el = document.createElement('div');
    el.id = 'kp-countdown';
    el.style.cssText = 'position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:9999;background:rgba(0,0,0,.35)';
    el.innerHTML = '<div style="font-size:64px;font-weight:900;color:#fff;text-shadow:0 8px 40px rgba(0,0,0,.6)">3</div>';
    document.body.appendChild(el);
    return el;
  }

  function start(callback){
    const el = ensureLayer();
    const label = el.firstElementChild;
    let n = 3;
    el.style.display='flex';
    label.textContent = n;
    const id = setInterval(()=>{
      n--;
      if(n>0){ label.textContent = n; }
      else{
        clearInterval(id);
        el.style.display='none';
        try{ callback && callback(); }catch(e){}
      }
    }, 700);
  }

  // public API
  window.KPCount = { start, isEnabled, setEnabled };

  // auto-bind toggle
  document.addEventListener('click', (e)=>{
    const t = e.target.closest('#countToggle');
    if(!t) return;
    setEnabled(t.checked);
  });
  document.addEventListener('DOMContentLoaded', ()=>{
    const t = document.querySelector('#countToggle');
    if(t) t.checked = isEnabled();
  });
})();
