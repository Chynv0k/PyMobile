function open(n){S.cur=n;ed.value=S.files[n];save();tabs();paint()}
function tabs(){const t=$('#tabs');t.innerHTML='';for(const n in S.files){const b=btn(n,()=>open(n),t);if(n===S.cur)b.className='on'}btn('+ Novo',()=>create(''),t);look()}
