function open(n){S.cur=n;ed.value=S.files[n];save();tabs();paint()}
function tabs(){const t=$('#tabs');t.innerHTML='';for(const n in S.files){const b=btn(n,()=>{if(b.dataset.seg)return delete b.dataset.seg;open(n)},t);segurar(b,n);if(n===S.cur)b.className='on'}btn('+ Novo',()=>novo(),t);look();const a=t.querySelector('.on');if(a)t.scrollLeft=a.offsetLeft-60}

function segurar(b,n){let t,x;const para=()=>clearTimeout(t);
b.onpointerdown=e=>{delete b.dataset.seg;x=e.clientX;t=setTimeout(()=>{b.dataset.seg=1;menuAba(b,n)},450)};
b.onpointermove=e=>{if(Math.abs(e.clientX-x)>10)para()};
b.onpointerup=b.onpointercancel=b.onpointerleave=para;b.oncontextmenu=e=>e.preventDefault()}
function menuAba(b,n){$('#pop')?.remove();const m=document.createElement('div');m.id='pop';document.body.append(m);
iconBtn('edit','Renomear',()=>{m.remove();renomear(n)},m);iconBtn('trash','Excluir',()=>{m.remove();apagar(n)},m).className='red';
const r=b.getBoundingClientRect();m.style.top=r.bottom+4+'px';m.style.left=Math.max(8,Math.min(r.left,innerWidth-m.offsetWidth-8))+'px';
addEventListener('pointerdown',function f(e){if(!m.contains(e.target)){m.remove();removeEventListener('pointerdown',f,true)}},true)}
