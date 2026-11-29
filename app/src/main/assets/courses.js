const Courses = (() => {
  const labels = {
    seconde:'Seconde', premiere:'Première', terminale:'Terminale', geipi:'Préparation concours Geipi Polytech'
  };
  const pools = new Map(Object.keys(labels).map(key=>[key,new Map()]));
  const counts = {seconde:0,premiere:0,terminale:0,geipi:0};
  // The six exam papers and the original automatismes belong to the concours course.
  for (const ex of Catalog.items.values()) {
    pools.get('geipi').set(ex.id,ex);
    if (!ex.archive) counts.geipi++;
  }
  function exactAnswer(value) {
    const [numerator,denominator]=String(value).split('/').map(Number);
    if(denominator===undefined) return String(numerator);
    let x=Math.abs(numerator), y=denominator;
    while(y){[x,y]=[y,x%y];}
    return denominator===x ? String(numerator/x) : (numerator/x)+'/'+(denominator/x);
  }
  function family(level,slug,topic,title,method,build) {
    // Stable 6 × 4 grid of small integers for mental arithmetic.
    for (let i=0;i<24;i++) {
      const [ask,answer,application]=build(i+1,2+i%6,2+Math.floor(i/6));
      const id=level+'-'+slug+'-'+(i+1);
      if (Catalog.items.has(id)) throw Error('Question en double '+id);
      const ref='A'+String(++counts[level]).padStart(3,'0');
      const ex={id,ref,level,topic,title,source:labels[level]+' · '+ref,archive:false,mode:'number',
        lead:'',ask,answer:exactAnswer(answer),steps:[method,application]};
      pools.get(level).set(id,ex);
      Catalog.items.set(id,ex);
    }
  }
  function selection(ids) {
    return [...pools.keys()].filter(id=>ids.includes(id));
  }
  function combine(ids) {
    const questions=new Map();
    for(const id of selection(ids)) for(const [key,ex] of pools.get(id)) questions.set(key,ex);
    return questions;
  }
  return {labels,pools,counts,family,selection,combine};
})();
if(typeof module!=='undefined') module.exports=Courses;
