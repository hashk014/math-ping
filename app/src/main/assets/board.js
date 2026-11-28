function openBoard(day, onClose) {
  const overlay = document.querySelector('#overlay');
  const storage = 'sheet:'+day;
  const initial = JSON.parse(localStorage.getItem(storage) || localStorage.getItem('sheet-v1') || '{}');
  let strokes = initial.day === day ? initial.strokes : [];
  let mode = 'pen', active = null, pointer = null, color = '#264cd4', beforeClear = null;
  overlay.innerHTML = '<section class="sheet" role="dialog" aria-modal="true" aria-label="Feuille de brouillon"><div class="sheet-head"><div><small>'+day.split('-').reverse().join('.')+'</small><h2>Mon brouillon</h2></div><button class="round" id="sheet-close" aria-label="Fermer le brouillon">'+icon('close')+'</button></div><div class="paper"><canvas aria-label="Surface de dessin au doigt ou au stylet"></canvas></div><div class="tools"><button id="ink" aria-label="Stylo bleu">'+icon('pen')+'</button><button id="orange" aria-label="Stylo orange"><i></i></button><button id="rub" aria-label="Gomme">'+icon('eraser')+'</button><button id="undo" aria-label="Annuler la dernière action">'+icon('undo')+'</button><button id="clear" aria-label="Effacer la feuille">'+icon('trash')+'</button></div><div id="confirm-clear"></div></section>';
  document.querySelector('#shell').inert = true;
  const canvas = overlay.querySelector('canvas'), ctx = canvas.getContext('2d');
  const close = overlay.querySelector('#sheet-close');
  close.focus();
  function save() { localStorage.setItem(storage, JSON.stringify({day, strokes})); }
  function repaint() {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio, 3);
    if (!w || !h) return;
    if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
      canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    for (const s of strokes) {
      ctx.globalCompositeOperation = s.mode === 'rub' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = ctx.fillStyle = s.color;
      ctx.lineWidth = s.mode === 'rub' ? 21 : 2.6; ctx.lineCap = ctx.lineJoin = 'round';
      const [first, ...rest] = s.points;
      ctx.beginPath(); ctx.arc(first[0]*w,first[1]*h,ctx.lineWidth/2,0,2*Math.PI); ctx.fill();
      ctx.beginPath(); ctx.moveTo(first[0]*w,first[1]*h);
      for (const [x,y] of rest) ctx.lineTo(x*w,y*h);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    for (const id of ['ink','orange','rub']) {
      const selected = mode === 'rub' ? id==='rub' : id === (color==='#264cd4'?'ink':'orange');
      overlay.querySelector('#'+id).setAttribute('aria-pressed', selected);
    }
    overlay.querySelector('#undo').disabled = !strokes.length && !beforeClear;
    overlay.querySelector('#clear').disabled = !strokes.length;
  }
  function point(e) {
    const r = canvas.getBoundingClientRect();
    return [Math.round((e.clientX-r.left)/r.width*2000)/2000, Math.round((e.clientY-r.top)/r.height*2000)/2000];
  }
  canvas.onpointerdown = e => {
    if (pointer !== null) return;
    beforeClear = null; pointer = e.pointerId; canvas.setPointerCapture(pointer);
    active = {mode, color, points:[point(e)]}; strokes.push(active); repaint();
  };
  canvas.onpointermove = e => {
    if (active && pointer === e.pointerId) { active.points.push(point(e)); repaint(); }
  };
  canvas.onpointerup = canvas.onpointercancel = e => {
    if (pointer === e.pointerId) { active = null; pointer = null; save(); }
  };
  overlay.querySelector('#ink').onclick = () => { mode='pen'; color='#264cd4'; repaint(); };
  overlay.querySelector('#orange').onclick = () => { mode='pen'; color='#d05a2a'; repaint(); };
  overlay.querySelector('#rub').onclick = () => { mode='rub'; repaint(); };
  overlay.querySelector('#undo').onclick = () => {
    if (beforeClear) { strokes = beforeClear; beforeClear = null; } else strokes.pop();
    save(); repaint();
  };
  overlay.querySelector('#clear').onclick = () => {
    const prompt = overlay.querySelector('#confirm-clear');
    prompt.innerHTML='<div class="confirm">Effacer tous les tracés ? <button id="keep">Garder</button><button id="wipe">Effacer</button></div>';
    prompt.querySelector('#keep').onclick=()=>prompt.replaceChildren();
    prompt.querySelector('#wipe').onclick=()=>{beforeClear=strokes; strokes=[]; save(); repaint(); prompt.replaceChildren();};
  };
  const observer = new ResizeObserver(repaint);
  observer.observe(canvas);
  close.onclick = () => { save(); observer.disconnect(); overlay.replaceChildren(); document.querySelector('#shell').inert=false; onClose(); };
  return () => close.click();
}

