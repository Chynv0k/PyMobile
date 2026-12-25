const MENUS={};
const add=(t,fn,where=dlg)=>btn(t,fn,where);
const line=()=>{const d=document.createElement('div');d.className='l';dlg.append(d);return d};
function show(m){dlg.innerHTML='';MENUS[m]();line();add('Fechar',()=>dlg.close(),dlg.lastChild);if(!dlg.open)dlg.showModal()}
