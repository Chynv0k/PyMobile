MENUS.files=()=>{titulo('Arquivos');
for(const n in S.files){const d=line();d.className='l card'+(n===S.cur?' on':'');
btn('',()=>{dlg.close();open(n)},d).append(n,small(`${S.files[n].split('\n').length} linhas`));
iconBtn('edit','',()=>renomear(n),d);iconBtn('trash','',()=>apagar(n),d).className='red'}
const d=line();d.className='l acoes';iconBtn('plus','Novo',novo,d);iconBtn('up','Importar',()=>$('#imp').click(),d);iconBtn('down','Exportar',share,d)};
