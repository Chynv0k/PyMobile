ed.addEventListener('input',e=>{if(e.inputType!=='insertText'||!e.data||e.data.length!==1)return;
const c=e.data,p=ed.selectionStart,next=ed.value[p]||'',close={'(':')','[':']','{':'}'}[c];
if(close&&(/^[\s)\]}:]?$/.test(next)||c==='{'&&/["']/.test(next)))ed.setRangeText(close,p,p,'preserve');
else if(')]}'.includes(c)&&next===c)ed.setRangeText('',p,p+1,'preserve');
else return;ed.oninput()});
