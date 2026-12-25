const st=document.createElement('div');st.id='status';$('#app').append(st);
const pos=()=>{const l=ed.value.slice(0,ed.selectionStart).split('\n');st.textContent=`Linha ${l.length}, coluna ${l.at(-1).length+1} · ${ok?'Python pronto':'carregando Python'}`};
document.addEventListener('selectionchange',pos);setInterval(pos,1000);pos();
