const tema=()=>S.theme||(S.light?'light':'pycharm');
function look(){const a=$('#av'),t=tema();a.style.backgroundImage=S.photo?`url(${S.photo})`:'';if(S.photo)a.textContent='';else if(S.name)a.textContent=S.name[0].toUpperCase();else a.innerHTML=svg('user');$('#who').textContent=S.name;
document.body.classList.toggle('light',t==='light');document.body.classList.toggle('pc',t==='pycharm');$('meta[name=theme-color]').content={pycharm:'#151823',dark:'#2b2d30',light:'#f2f2f2'}[t]}
