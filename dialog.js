const MENUS={};
const add=(t,fn,where=dlg)=>btn(t,fn,where);
const line=()=>{const d=document.createElement('div');d.className='l';dlg.append(d);return d};
function show(m){dlg.className=m==='me'?'':'menu';dlg.innerHTML='';MENUS[m]();closer();if(!dlg.open)dlg.showModal()}
const closer=()=>{const x=btn('✕',()=>dlg.close(),dlg);x.className='x';x.ariaLabel='Fechar';dlg.prepend(x)};
dlg.onclick=e=>{const b=dlg.getBoundingClientRect();if(e.target===dlg&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dlg.close()};
