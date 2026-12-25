let RATIO=0;
function fitCols(){const c=$('#code'),W=c.clientWidth;if(!W)return;
if(!RATIO){const s=document.createElement('span');s.textContent='0'.repeat(50);s.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:100px ui-monospace,Menlo,monospace';document.body.append(s);RATIO=s.getBoundingClientRect().width/5000;s.remove()}
const n=Math.max(1,...ed.value.split('\n').map(l=>l.length)),fs=Math.max(11.5,Math.min(15,Math.floor((W-39)/n/RATIO*10)/10));
c.style.setProperty('--f',fs+'px');sync()}
new ResizeObserver(fitCols).observe($('#code'));
