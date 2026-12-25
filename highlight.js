const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const RE=/(#.*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\.|[^"\
])*"?|'(?:\.|[^'\
])*'?)|(False|None|True|and|as|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with)|(print|input|int|float|str|len|range|list|dict|set|sum|min|max|abs|round|type|open|sorted|bool)|(\d+(?:\.\d+)?)|([()\[\]{}])/g;
function paint(){const v=ed.value;let h='',p=0;
for(const m of v.matchAll(RE)){const g=[1,2,3,4,5,6].find(i=>m[i]),c=m[6]?('{}'.includes(m[0])?'b':'q'):' cskun'[g],f=g===2&&/f/i.test(v[m.index-1]||'');
h+=esc(v.slice(p,m.index))+m[0].split('
').map(s=>{s=esc(s);if(f)s=s.replace(/\{[^{}]*\}?/g,'<i class="b">$&</i>');return `<i class="${c}">${s}</i>`}).join('
');p=m.index+m[0].length}
$('#hl').innerHTML=(h+esc(v.slice(p))).split('
').map(l=>`<div class="ln">${l||'<br>'}</div>`).join('');fitCols()}
function sync(){const hl=$('#hl');hl.scrollTop=ed.scrollTop;hl.scrollLeft=ed.scrollLeft}
