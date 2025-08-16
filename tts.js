
// KPTTS: Tiny TTS helper (female English) — safe, optional
(function(){
  const KEY='kids_tts_enabled';
  const OPT= {rate:0.95, pitch:1.15, volume:1.0, lang:'en-US'}; // child-like

  function isEnabled(){ try{return localStorage.getItem(KEY)==='1'}catch(e){return false} }
  function setEnabled(v){ try{localStorage.setItem(KEY, v?'1':'0')}catch(e){} }

  function pickFemaleVoice(){
    const voices = window.speechSynthesis.getVoices();
    // Prefer en female
    const cand = voices.filter(v=>/en/i.test(v.lang||'') && /female|woman|girl|child/i.test(v.name||''));
    return cand[0] || voices.find(v=>/en/i.test(v.lang||'')) || voices[0] || null;
  }

  function speak(text){
    if(!isEnabled() || !('speechSynthesis' in window)) return;
    if(!text || typeof text!=='string') return;
    try{
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickFemaleVoice();
      if(v) u.voice = v;
      u.lang = OPT.lang; u.rate = OPT.rate; u.pitch = OPT.pitch; u.volume = OPT.volume;
      window.speechSynthesis.speak(u);
    }catch(e){ /* no-op */ }
  }

  // public API
  window.KPTTS = { speak, isEnabled, setEnabled };

  // auto-bind toggle in settings if present
  document.addEventListener('click', (e)=>{
    const t = e.target.closest('#ttsToggle');
    if(!t) return;
    setEnabled(t.checked);
  });
  // sync UI on load
  document.addEventListener('DOMContentLoaded', ()=>{
    const t = document.querySelector('#ttsToggle');
    if(t) t.checked = isEnabled();
  });
})();
