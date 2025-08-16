
Kids Pro — Addons (safe):
- tts.js provides window.KPTTS.speak(text) if enabled in Settings.
- countdown.js provides window.KPCount.start(cb) if enabled in Settings.

Integration (optional, 1 line):
- When you set the target word/animal in game.js, call:
    if (window.KPTTS && KPTTS.isEnabled()) KPTTS.speak(targetName);
- When starting a game (on Start button), wrap your starter:
    if (window.KPCount && KPCount.isEnabled()) KPCount.start(()=> startGame());
    else startGame();
