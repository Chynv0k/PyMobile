let RATIO=0;
function fitCols(){const c=$('#code'),W=c.clientWidth;if(!W)return;
if(!RATIO){const s=document.createElement('span');s.textContent='0'.repeat(50);s.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:100px ui-monospace,Menlo,monospace';document.body.append(s);RATIO=s.getBoundingClientRect().width/5000;s.remove()}
const L=Math.max(...ed.value.split('\n').map(l=>l.length))+1,fs=Math.max(8,Math.min(15,Math.floor((W-63)/L/RATIO*10)/10));
c.style.setProperty('--f',fs+'px');
const ch=fs*RATIO,pr=W-48-(Math.floor((W-63)/ch)*ch+7)+'px';ed.style.paddingRight=$('#hl').style.paddingRight=pr;sync()}
new ResizeObserver(fitCols).observe($('#code'));
