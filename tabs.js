function open(n){S.cur=n;ed.value=S.files[n];save();tabs();paint()}
function tabMenu(n){
  dlg.innerHTML='';
  titulo(n);
  const sub=document.createElement('p');sub.className='tit-sub';sub.textContent='O que você quer fazer com este arquivo?';dlg.append(sub);
  const d=line();d.className='l acoes';
  iconBtn('edit','Renomear',()=>renomear(n),d);
  iconBtn('trash','Excluir',()=>apagar(n),d).className='danger';
  closer();
  if(!dlg.open)dlg.showModal();
}
function tabs(){
  const t=$('#tabs');t.innerHTML='';
  for(const n in S.files){
    const b=btn(n,()=>{if(b._held){b._held=false;return}open(n)},t);
    if(n===S.cur)b.className='on';
    let tm=null;
    b.addEventListener('pointerdown',()=>{b._held=false;tm=setTimeout(()=>{b._held=true;tabMenu(n)},550)});
    const cancel=()=>{if(tm){clearTimeout(tm);tm=null}};
    b.addEventListener('pointerup',cancel);
    b.addEventListener('pointerleave',cancel);
    b.addEventListener('pointercancel',cancel);
    b.addEventListener('contextmenu',e=>{e.preventDefault();cancel();tabMenu(n)});
  }
  btn('+ Novo',()=>novo(),t);
  look();
}
