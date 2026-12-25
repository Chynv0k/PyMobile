MENUS.files=()=>{
  titulo('Arquivos');
  const sub=document.createElement('p');sub.className='tit-sub';sub.textContent='Seus scripts salvos neste aparelho';dlg.append(sub);
  for(const n in S.files){
    const d=line();d.className='l card'+(n===S.cur?' on':'');
    const linhas=S.files[n].split('\n').length;
    btn('',()=>{dlg.close();open(n)},d).append(n,small(`${linhas} ${linhas===1?'linha':'linhas'}${n===S.cur?' · aberto agora':''}`));
    iconBtn('edit','',()=>renomear(n),d);
    iconBtn('trash','',()=>apagar(n),d).className='red';
  }
  const d=line();d.className='l acoes';
  iconBtn('plus','Novo',novo,d);
  iconBtn('up','Importar',()=>$('#imp').click(),d);
  iconBtn('down','Exportar',share,d);
};
