let inkDatabase;
function paperDatabase() {
  if (!inkDatabase) inkDatabase=new Promise((resolve,reject)=>{
    const request=indexedDB.open('mathping-paper',1);
    request.onupgradeneeded=()=>{request.result.createObjectStore('pages');request.result.createObjectStore('lines');};
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>{inkDatabase=null;reject(request.error);};
  });
  return inkDatabase;
}
function dbValue(request) {
  return new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
}
function openBoard(day,onClose) {
  const overlay=document.querySelector('#overlay');
  overlay.innerHTML='<section class="sheet" role="dialog" aria-modal="true" aria-label="Brouillon vectoriel"><div class="sheet-head"><h2>Mon brouillon</h2><div class="sheet-actions">'+
    '<details id="more-tools" class="board-more"><summary>Outils</summary><div class="tool-menu">'+
    '<div class="zoom-row"><button id="minus" aria-label="Dézoomer">−</button><button id="home-view" aria-label="Recentrer à 100 %">100 %</button><button id="plus" aria-label="Zoomer">+</button></div>'+
    '<button id="orange">Stylo orange</button><button id="pan">Déplacer la feuille</button><button id="clear">Effacer la feuille</button><div id="wipe-confirm"></div></div></details>'+
    '<button class="round" id="sheet-close" aria-label="Fermer le brouillon">'+icon('close')+'</button></div></div>'+
    '<div class="paper"><canvas aria-label="Dessiner avec un doigt, naviguer et zoomer avec deux doigts"></canvas></div>'+
    '<div class="tools"><button id="ink" aria-label="Stylo bleu">'+icon('pen')+'</button><button id="rub" aria-label="Gomme">'+icon('eraser')+'</button><button id="undo" aria-label="Annuler">'+icon('undo')+'</button></div><div id="board-note" role="status">Deux doigts pour déplacer et zoomer.</div></section>';
  const node=id=>overlay.querySelector('#'+id), canvas=overlay.querySelector('canvas'),ctx=canvas.getContext('2d');
  document.querySelector('#shell').inert=true;
  let view=PaperSpace.origin(),lines=[],active=null,gesture=null,mode='ink',backup=null;
  let db=null,ready=false,closed=false,frame=0,saveTimer=0;
  const pointers=new Map();
  const paths=new WeakMap();
  function warn(){if(!closed)node('board-note').textContent='Stockage indisponible. Les tracés de cette session ne sont pas sauvegardés.';}
  function persist(added=[],removed=[]) {
    if(!db || !ready)return;
    const tx=db.transaction(['pages','lines'],'readwrite');
    for(const line of added)tx.objectStore('lines').put(line,[day,line.id]);
    for(const id of removed)tx.objectStore('lines').delete([day,id]);
    tx.objectStore('pages').put({view,ids:lines.map(l=>l.id)},day);
    tx.onabort=warn;
  }
  function newLine(p,tool=mode){
    return {id:crypto.randomUUID(),base:{...PaperSpace.at(view,p.x,p.y),zoom:view.zoom},
      color:tool==='orange'?'#d05a2a':'#264cd4',rub:tool==='rub',width:tool==='rub'?21:2.6,points:[[0,0]],bounds:[0,0,0,0]};
  }
  function append(line,x,y){
    line.points.push([x,y]);const b=line.bounds;
    b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);
  }
  function insideInk(line,x,y){
    const r=line.width/2,b=line.bounds;
    if(x<b[0]-r||x>b[2]+r||y<b[1]-r||y>b[3]+r)return false;
    let ax=0,ay=0;
    for(const [bx,by] of line.points){
      const dx=bx-ax,dy=by-ay,len=dx*dx+dy*dy;
      const t=len?Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/len)):0;
      if(Math.hypot(x-ax-t*dx,y-ay-t*dy)<=r)return true;
      ax=bx;ay=by;
    }
    return false;
  }
  function redraw(){
    frame=0;if(closed)return;
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,3);
    if(!w||!h)return;
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    for(const line of active?[...lines,active]:lines){
      if(view.level-line.base.level>42){
        // A viewport this small lies inside a single subpixel of the original ink.
        if(insideInk(line,PaperSpace.displacement(view,line.base,'x'),PaperSpace.displacement(view,line.base,'y'))){
          ctx.setTransform(dpr,0,0,dpr,0,0);
          ctx.globalCompositeOperation=line.rub?'destination-out':'source-over';
          ctx.fillStyle=line.color;ctx.fillRect(0,0,w,h);
        }
        continue;
      }
      const scale=view.zoom/line.base.zoom*2**(view.level-line.base.level);
      if(scale<0.000001)continue;
      const x=PaperSpace.displacement(line.base,view,'x'),y=PaperSpace.displacement(line.base,view,'y');
      const b=line.bounds, r=line.width/2;
      if(x+(b[2]+r)*scale<0||x+(b[0]-r)*scale>w||y+(b[3]+r)*scale<0||y+(b[1]-r)*scale>h)continue;
      if(!Number.isFinite(scale+x+y))continue;
      ctx.globalCompositeOperation=line.rub?'destination-out':'source-over';
      ctx.strokeStyle=ctx.fillStyle=line.color;ctx.lineWidth=line.width;ctx.lineCap=ctx.lineJoin='round';
      ctx.setTransform(scale*dpr,0,0,scale*dpr,x*dpr,y*dpr);
      let path=paths.get(line);
      if(!path){path=new Path2D();path.moveTo(0,0);for(const [px,py] of line.points)path.lineTo(px,py);if(line!==active)paths.set(line,path);}
      if(line.points.length===1){ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.fill();}else ctx.stroke(path);
    }
    ctx.globalCompositeOperation='source-over';
    const gap=24*view.zoom, period=24n*1024n;
    const offset=key=>-Number(BigInt(view[key])%period)*view.zoom/1024;
    canvas.parentElement.style.backgroundSize=gap+'px '+gap+'px';
    canvas.parentElement.style.backgroundPosition=offset('x')+'px '+offset('y')+'px';
    node('home-view').textContent=Math.abs(view.level)<9?Number((100*view.zoom*2**view.level).toPrecision(3))+' %':'2^'+view.level+' ×';
    for(const id of ['ink','orange','rub','pan'])node(id).setAttribute('aria-pressed',id===mode);
    node('undo').disabled=!lines.length&&!backup;node('clear').disabled=!lines.length;
  }
  function paint(){if(!closed&&!frame)frame=requestAnimationFrame(redraw);}
  function saveView(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>persist(),160);}
  function pointer(e){const box=canvas.getBoundingClientRect();return {x:e.clientX-box.left,y:e.clientY-box.top};}
  function pair(){
    const [a,b]=pointers.values();
    if(!a)return null;
    if(!b)return {x:a.x,y:a.y,dist:1};
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,dist:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  }
  function resetGesture(){const pos=pair();gesture=pos?{...pos,view}:null;}
  function finishLine(){
    if(!active)return;
    const line=active;active=null;lines.push(line);backup=null;persist([line]);paint();
  }
  canvas.onpointerdown=e=>{
    if(!ready || e.button>1)return;
    node('more-tools').open=false;
    canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,pointer(e));
    if(pointers.size>1||mode==='pan'||e.button===1){
      if(active && (active.bounds[2]-active.bounds[0]>4 || active.bounds[3]-active.bounds[1]>4))finishLine();
      active=null;resetGesture();
    }
    else active=newLine(pointer(e));paint();
  };
  canvas.onpointermove=e=>{
    if(!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,pointer(e));
    if(gesture){
      const pos=pair();view=PaperSpace.transform(gesture.view,gesture.x,gesture.y,pos.x,pos.y,pos.dist/gesture.dist);
      paint();return;
    }
    if(!active)return;
    const ox=PaperSpace.displacement(active.base,view,'x'),oy=PaperSpace.displacement(active.base,view,'y');
    const batch=e.getCoalescedEvents?.()||[];
    for(const sample of batch.length?batch:[e]){
      const pos=pointer(sample);append(active,pos.x-ox,pos.y-oy);
    }
    paint();
  };
  function release(e){
    if(!pointers.delete(e.pointerId))return;
    if(gesture){resetGesture();saveView();}else finishLine();
  }
  canvas.onpointerup=canvas.onpointercancel=release;
  function zoom(x,y,factor){view=PaperSpace.transform(view,x,y,x,y,factor);paint();saveView();}
  canvas.addEventListener('wheel',e=>{e.preventDefault();const p=pointer(e);zoom(p.x,p.y,Math.exp(-Math.sign(e.deltaY)*0.18));},{passive:false});
  node('minus').onclick=()=>zoom(canvas.clientWidth/2,canvas.clientHeight/2,0.5);
  node('plus').onclick=()=>zoom(canvas.clientWidth/2,canvas.clientHeight/2,2);
  node('home-view').onclick=()=>{view=PaperSpace.origin();paint();saveView();};
  for(const id of ['ink','orange','rub','pan'])node(id).onclick=()=>{
    mode=id;
    node('more-tools').open=false;
    const hints={ink:'Deux doigts pour déplacer et zoomer.',orange:'Stylo orange · Deux doigts pour zoomer.',rub:'Gomme · Passe sur le trait à effacer.',pan:'Déplace la feuille avec un doigt.'};
    node('board-note').textContent=hints[id];
    if(id==='orange'||id==='pan')node('more-tools').querySelector('summary').focus();
    paint();
  };
  node('undo').onclick=()=>{
    if(backup){lines=backup;backup=null;persist(lines);}else if(lines.length){const removed=lines.pop();persist([],[removed.id]);}
    paint();
  };
  node('clear').onclick=()=>{
    node('wipe-confirm').innerHTML='Effacer tous les tracés ? <button id="wipe">Effacer</button> <button id="keep">Garder</button>';
    node('keep').onclick=()=>node('wipe-confirm').replaceChildren();
    node('wipe').onclick=()=>{backup=lines;lines=[];persist([],backup.map(l=>l.id));node('wipe-confirm').replaceChildren();node('more-tools').open=false;paint();};
  };
  const observer=new ResizeObserver(paint);observer.observe(canvas);
  async function init(){
    try{
      db=await paperDatabase();if(closed)return;
      const meta=await dbValue(db.transaction('pages').objectStore('pages').get(day));
      if(closed)return;
      if(meta){
        view=meta.view;
        const store=db.transaction('lines').objectStore('lines');
        lines=(await Promise.all(meta.ids.map(id=>dbValue(store.get([day,id]))))).filter(Boolean);
      }else{
        const old=JSON.parse(localStorage.getItem('sheet:'+day)||localStorage.getItem('sheet-v1')||'null');
        if(old?.day===day && Array.isArray(old.strokes)){
          for(const s of old.strokes){
            if(!s.points.length)continue;
            const px=s.points[0][0]*canvas.clientWidth,py=s.points[0][1]*canvas.clientHeight;
            const line=newLine({x:px,y:py},s.mode==='rub'?'rub':'ink');line.color=s.color;
            for(const [x,y] of s.points.slice(1))append(line,x*canvas.clientWidth-px,y*canvas.clientHeight-py);
            lines.push(line);
          }
          ready=true;persist(lines);
        }
      }
    }catch{warn();}
    ready=true;paint();
  }
  function close(){
    if(closed)return;finishLine();persist();closed=true;clearTimeout(saveTimer);cancelAnimationFrame(frame);observer.disconnect();
    overlay.replaceChildren();document.querySelector('#shell').inert=false;onClose();
  }
  node('sheet-close').onclick=close;node('sheet-close').focus();init();paint();
  return close;
}
