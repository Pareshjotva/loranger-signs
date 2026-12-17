/** Runs before paint: logo splash first, site hidden until intro finishes. */
export function BootScript() {
  const code = `(function(){try{var k='loranger-intro-seen';var r=document.documentElement;if(sessionStorage.getItem(k)==='1'){r.classList.add('intro-done');}else{r.classList.add('intro-pending');}}catch(e){document.documentElement.classList.add('intro-pending');}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
