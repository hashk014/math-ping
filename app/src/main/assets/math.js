// Only authored content is typeset. User answers keep their original text and grading values.
const formulaCache=new Map();
function typeset(tex) {
  if (!formulaCache.has(tex)) {
    if (formulaCache.size>=600) formulaCache.clear();
    formulaCache.set(tex,katex.renderToString(tex,{output:'htmlAndMathml',trust:false,strict:'error'}));
  }
  return '<span class="math-run">'+formulaCache.get(tex)+'</span>';
}
function mathText(value) {
  const text=String(value);
  const fraction=text.match(/^(-?\d+)\/(\d+)$/);
  if (fraction) return typeset('\\frac{'+fraction[1]+'}{'+fraction[2]+'}');
  return text.split(/\$([^$\n]+)\$/).map((part,i)=>i%2 ? typeset(part) : esc(part)).join('');
}
function questionHeading(text) {
  const equation=text.match(/^\$([^$\n]+)\$[.]?$/);
  if(equation) return '<h2 class="math-statement">'+typeset('\\displaystyle '+equation[1])+'</h2>';
  return '<h2>'+mathText(text)+'</h2>';
}
