let w,busy=false,ok=false;
const idle=()=>{busy=false;$('#run').textContent='Executar';$('#run').classList.remove('stop')};
let failed=false;function boot(){failed=false;ok=false;w=new Worker('worker.js');w.onmessage=({data:m})=>{
if(m.t==='r'){ok=true;if(!busy){say('\nPython pronto. Toque em Executar.\n')}}
if(m.t==='f'){failed=true;say('\nNão consegui carregar o Python. Confira a internet e toque em Executar de novo.\n','err');idle()}
if(m.t==='o')say(m.s.slice(-20000));
if(m.t==='i'){say(m.p);const i=document.createElement('input');i.enterKeyHint='send';i.autocapitalize='off';i.placeholder='Digite e aperte enter';con.append(i);i.focus();i.onkeydown=e=>{if(e.key!=='Enter')return;const v=i.value;i.remove();say(v+'\n','s');w.postMessage({t:'a',v})}}
if(m.t==='d'){if(m.e){const [n,msg,l]=m.e;say(`\n${n}${l?' na linha '+l:''}: ${msg}\n${HELP[n]||''}\n`,'err')}else say('\nPrograma finalizado.\n','c');idle()}}}
$('#run').onclick=()=>{if(busy){w.terminate();con.querySelector('input')?.remove();say('\nExecução interrompida.\n','err');idle();boot();return}if(failed){w.terminate();boot()}busy=true;$('#run').textContent='Parar';$('#run').classList.add('stop');ed.blur();con.textContent=ok?'':'Aguarde o Python carregar…\n';S.runs++;save();w.postMessage({t:'run',code:ed.value,name:S.cur,files:S.files})};
