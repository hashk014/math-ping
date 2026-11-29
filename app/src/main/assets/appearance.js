// Keep the current WebView (including open drafts) when Android changes night mode.
function syncAppearance(){
  document.documentElement.toggleAttribute('data-reduce-motion',window.MathPing?.reduceMotion?.()===true);
  if(window.MathPing?.prefersDark) {
    document.getElementById('night-colors').media=window.MathPing.prefersDark()?'all':'not all';
  }
}
syncAppearance();
