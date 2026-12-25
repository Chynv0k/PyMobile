ed.onscroll=sync;
ed.oninput=()=>{const v=ed.value.replace(/[“”]/g,'"').replace(/[‘’]/g,"'");if(v!==ed.value){const a=ed.selectionStart;ed.value=v;ed.setSelectionRange(a,a)}S.files[S.cur]=v;save();paint();sync()};
const type=t=>{ed.focus();document.execCommand('insertText',false,t)};
ed.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();type('    ')}if(e.key==='Enter'){e.preventDefault();const l=ed.value.slice(0,ed.selectionStart).split('\n').pop();type('\n'+l.match(/^ */)[0]+(/:\s*(#.*)?$/.test(l)?'    ':''));requestAnimationFrame(()=>{ed.scrollLeft=0;sync()})}};
