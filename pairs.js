ed.addEventListener('input',e=>{if(e.inputType!=='insertText'||e.data?.length!==1)return;
const c=e.data,p=ed.selectionStart,v=ed.value,next=v[p]||'',ant=v[p-2]||'',close={'(':')','[':']','{':'}'}[c],linha=v.slice(0,p-1).split('\n').pop();
if(c===' '&&next==='}'&&/[fF]["'].*\{[^{}]*[\w)\]]$/.test(linha)){ed.setRangeText('',p-1,p,'end');ed.setRangeText(' ',p,p,'end')}
else if(close&&(/^[\s)\]}:]?$/.test(next)||c==='{'&&/["']/.test(next)))ed.setRangeText(close,p,p,'preserve');
else if(')]}"\''.includes(c)&&next===c)ed.setRangeText('',p,p+1,'preserve');
else if((c==='"'||c==="'")&&/^[\s)\]}:,]?$/.test(next)&&linha.split(c).length%2&&(!/\w/.test(ant)||/(^|\W)[fF]$/.test(linha)))ed.setRangeText(c,p,p,'preserve');
else return;ed.oninput()});
