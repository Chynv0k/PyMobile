const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const RE=/(#.*)|("""[\s\S]*?(?:"""|$)|\'\'\'[\s\S]*?(?:\'\'\'|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|\b(False|None|True|and|as|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with)\b|\b(print|input|int|float|str|len|range|list|dict|set|sum|min|max|abs|round|type|open|sorted|bool)\b|\b(\d+(?:\.\d+)?)\b|([()\[\]{}])/g;
function paint(){const v=ed.value;let h='',p=0;
for(const m of v.matchAll(RE)){const g=[1,2,3,4,5,6].find(i=>m[i]),c=m[6]?('{}'.includes(m[0])?'b':'q'):' cskun'[g],f=g===2&&/f/i.test(v[m.index-1]||'');
h+=esc(v.slice(p,m.index))+m[0].split('\n').map(s=>{s=esc(s);if(f)s=s.replace(/\{[^{}]*\}?/g,'<i class="b">$&</i>');return `<i class="${c}">${s}</i>`}).join('\n');p=m.index+m[0].length}
$('#hl').innerHTML=(h+esc(v.slice(p))).split('\n').map(l=>`<div class="ln">${l||'<br>'}</div>`).join('');sync()}
function sync(){$('#hl').scrollTop=ed.scrollTop}
function fitCols(){const s=document.createElement('span');s.textContent='0'.repeat(50);s.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:var(--f) ui-monospace,Menlo,monospace';document.body.append(s);
const ch=s.getBoundingClientRect().width/50,W=$('#code').clientWidth;s.remove();if(!W||!ch)return;
const pr=W-48-(Math.floor((W-63)/ch)*ch+7)+'px';ed.style.paddingRight=$('#hl').style.paddingRight=pr;sync()}
new ResizeObserver(fitCols).observe($('#code'));
