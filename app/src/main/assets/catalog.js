const Catalog = (() => {
  const items = new Map();
  function add(year, groups) {
    for (const {page,topic,title,lead,items: rows} of groups) {
      for (const [ref,ask,key,method,reason,options] of rows) {
        const id = year+'-'+ref;
        if (items.has(id)) throw Error('Référence en double '+id);
        let mode='written', answer=key, choices;
        if (key==='V' || key==='F') {
          mode='choice'; choices=['Vrai','Faux']; answer=key==='V'?'Vrai':'Faux';
        } else if (key.startsWith('#')) {
          mode='number'; answer=key.slice(1);
        } else if (options) {
          choices=options.split('~');
          if (/^[A-G]+$/.test(key) && !choices.includes(key)) {
            mode='letters';
          } else mode='choice';
        }
        items.set(id,{id,year,page,ref,topic,title,lead,ask,mode,answer,choices,steps:[method,reason],
          archive:true,source:year+' · '+ref+' · p. '+page});
      }
    }
  }
  function session(entries, history, pool=items) {
    const eligible=Object.entries(entries).filter(([,e])=>pool.has(e.id));
    const rounds=eligible.map(([,e])=>e.round);
    let round=rounds.length ? Math.max(...rounds) : 1;
    let current=eligible.filter(([,e])=>e.round===round);
    let done=new Set(current.filter(([d])=>history[d]).map(([,e])=>e.id));
    if(done.size===pool.size) {round++; current=[]; done=new Set();}
    return {round,current,done};
  }
  function next(date,entries,history,seed,previews={},course=items) {
    if(entries[date]) return {...entries[date],date};
    const {round,current}=session(entries,history,course);
    const reserved=new Set(current.map(([,e])=>e.id));
    const available=[...course.keys()].filter(id=>!reserved.has(id));
    if(!available.length) {
      const [pending, item]=current.filter(([d])=>!history[d]).sort(([a],[b])=>a.localeCompare(b))[0];
      return {...item,date:pending};
    }
    const seen=previews.round===round ? previews.seen : {};
    const today=available.find(id=>seen[id]===date);
    if(today) return {id:today,round,date};
    // Give every unseen question a turn before redisplaying a skipped preview.
    const oldest=available.reduce((min,id)=>!seen[id] || seen[id]<min ? (seen[id]||'') : min,'9999-12-31');
    const candidates=available.filter(id=>(seen[id]||'')===oldest);
    let hash=2166136261;
    for(const c of seed+'/'+date+'/'+round) hash=Math.imul(hash^c.charCodeAt(0),16777619);
    const last=Object.entries(entries).filter(([d])=>d<date).sort(([a],[b])=>b.localeCompare(a))[0]?.[1].id;
    const pool=candidates.length>1 ? candidates.filter(id=>id!==last) : candidates;
    return {id:pool[(hash>>>0)%pool.length], round,date};
  }
  return {items,add,next,session};
})();
if(typeof module!=='undefined') module.exports=Catalog;
