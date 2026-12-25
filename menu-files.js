MENUS.files=()=>{const ns=Object.keys(S.files);titulo('Arquivos',ns.length+(ns.length>1?' arquivos':' arquivo')+' neste projeto','file');
for(const n of ns){const at=n===S.cur,q=S.files[n].split('\n').length,d=line();d.className='l card'+(at?' on':'');d.style.setProperty('--c',at?'#3574f0':'#6c707e');
const b=btn('',()=>{dlg.close();open(n)},d);b.innerHTML=`<i class="ico">${svg('file')}</i><span></span>`;b.lastChild.append(n,small(q+(q>1?' linhas':' linha')+(at?' · aberto':'')));
iconBtn('edit','',()=>renomear(n),d);iconBtn('trash','',()=>apagar(n),d).className='red'}
const d=line();d.className='l acoes';iconBtn('plus','Novo',novo,d).className='ok';iconBtn('up','Importar',()=>$('#imp').click(),d);iconBtn('down','Exportar',share,d)};
