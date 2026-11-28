// Coordinates are dyadic integers. Zoom changes the unit, never the stored ink.
const PaperSpace = (() => {
  const units=1024;
  const shift=(v,n)=>n>=0?v<<BigInt(n):v>>BigInt(-n);
  const origin=()=>({x:'0',y:'0',level:0,zoom:1});
  function at(view,x,y) {
    return {level:view.level,x:(BigInt(view.x)+BigInt(Math.round(x*units/view.zoom))).toString(),
      y:(BigInt(view.y)+BigInt(Math.round(y*units/view.zoom))).toString()};
  }
  function displacement(a,b,axis){
    const level=Math.max(a.level,b.level);
    const delta=shift(BigInt(a[axis]),level-a.level)-shift(BigInt(b[axis]),level-b.level);
    // Convert only the visible difference, after cancelling the common origin exactly.
    return Number(shift(delta,b.level-level))*b.zoom/units;
  }
  function setAnchor(anchor,level,zoom,x,y){
    return {level,zoom,x:(shift(BigInt(anchor.x),level-anchor.level)-BigInt(Math.round(x*units/zoom))).toString(),
      y:(shift(BigInt(anchor.y),level-anchor.level)-BigInt(Math.round(y*units/zoom))).toString()};
  }
  function transform(view,startX,startY,endX,endY,factor){
    if(!Number.isFinite(factor)||factor<=0)return view;
    const scale=view.zoom*factor, steps=Math.floor(Math.log2(scale));
    return setAnchor(at(view,startX,startY),view.level+steps,scale/2**steps,endX,endY);
  }
  return {origin,at,displacement,transform};
})();
if(typeof module!=='undefined') module.exports=PaperSpace;
