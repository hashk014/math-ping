// The sounds are synthesized locally. Each note decays to silence and releases its nodes.
const Feedback = (() => {
  let audio=null;
  const motifs={
    select:[[0,660,.065]], deselect:[[0,495,.055]],
    enter:[[0,523,.08],[.06,659,.11]], retry:[[0,247,.12]],
    guided:[[0,392,.10],[.09,523,.16]], solved:[[0,659,.11],[.08,880,.20]],
    daily:[[0,523,.13],[.08,659,.14],[.16,784,.15],[.25,1047,.26]]
  };
  function enabled(){return localStorage.getItem('sounds-v1')!=='off';}
  function reduced(){return document.documentElement.hasAttribute('data-reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;}
  function sound(event){
    if(!enabled() || document.hidden || window.MathPing?.soundAllowed?.()===false) return;
    try {
      audio ??= new AudioContext();
      if(audio.state!=='running') audio.resume().catch(()=>{});
      const start=audio.currentTime+.008;
      for(const [offset,pitch,duration] of motifs[event]){
        const note=audio.createOscillator(), gain=audio.createGain(), at=start+offset;
        note.type='sine';
        note.frequency.setValueAtTime(pitch*1.008,at);
        note.frequency.exponentialRampToValueAtTime(pitch,at+.025);
        gain.gain.setValueAtTime(.0001,at);
        gain.gain.exponentialRampToValueAtTime(.095,at+.008);
        gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
        note.connect(gain);gain.connect(audio.destination);
        note.onended=()=>{note.disconnect();gain.disconnect();};
        note.start(at);note.stop(at+duration+.01);
      }
    } catch { /* Audio may be unavailable while another app holds the output. */ }
  }
  function result(kind){
    sound(kind);
    if(reduced()) return;
    const banner=document.querySelector('.result-banner');
    if(!banner) return;
    banner.animate([{opacity:.65,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
    if(kind==='guided') return;
    const burst=document.createElement('span');
    burst.className='paper-burst';burst.setAttribute('aria-hidden','true');
    const count=kind==='daily'?15:8;
    for(let i=0;i<count;i++){
      const fleck=document.createElement('i'), angle=Math.PI*(.10+.80*i/(count-1));
      const reach=32+Math.random()*24;
      fleck.style.setProperty('--dx',Math.cos(angle)*reach+'px');
      fleck.style.setProperty('--dy',-Math.sin(angle)*reach+'px');
      fleck.style.setProperty('--spin',(i%2?1:-1)*(45+i*12)+'deg');
      burst.append(fleck);
    }
    banner.append(burst);
    setTimeout(()=>burst.remove(),700);
  }
  function retry(){
    sound('retry');
    if(!reduced()) document.querySelector('#form .feedback')?.animate(
      [{opacity:0,transform:'translateY(-3px)'},{opacity:1,transform:'none'}],{duration:180});
  }
  return {enabled,reduced,sound,result,retry};
})();
