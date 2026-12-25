function pergunta(t,valor,ok,fn){dlg.innerHTML='';titulo(t);
const i=Object.assign(document.createElement('input'),{value:valor??'',placeholder:'nome.py',autocapitalize:'off',hidden:valor===null});dlg.append(i);
const d=line();d.className='l acoes';btn('Cancelar',()=>dlg.close(),d);const b=btn(ok,()=>fn(i.value),d);b.className=valor===null?'danger':'ok';
i.onkeydown=e=>{if(e.key==='Enter')b.click()};d.onpointerdown=d.onmousedown=e=>e.preventDefault();dlg.className=valor===null?'':'topo';closer();if(!dlg.open)dlg.showModal();if(valor!==null)i.focus()}
function renomear(n){const m=dlg.open,fim=()=>m?show('files'):dlg.close();pergunta('Renomear arquivo',n,'Salvar',v=>{const x=fileName(v);if(!x||x===n)return fim();if(x in S.files)return alert('Já existe um arquivo com esse nome.');S.files[x]=S.files[n];delete S.files[n];if(S.cur===n)S.cur=x;open(S.cur);fim()})}
function apagar(n){const m=dlg.open,fim=()=>m?show('files'):dlg.close();if(Object.keys(S.files).length<2)return alert('Deixe pelo menos um arquivo.');pergunta(`Apagar ${n}?`,null,'Apagar',()=>{delete S.files[n];open(S.cur===n?Object.keys(S.files)[0]:S.cur);fim()})}
const novo=()=>pergunta('Novo arquivo','','Criar',v=>{create('',v.trim()||'arquivo');ed.focus()});
