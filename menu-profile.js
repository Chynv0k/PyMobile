MENUS.me=()=>{
const el=(t,p)=>Object.assign(document.createElement(t),p);
const f=el('div',{id:'foto',tabIndex:0,title:'Trocar foto',onclick:()=>$('#pic').click()}),n=el('h2'),i=el('input',{placeholder:'Escreva seu nome',value:S.name,maxLength:30}),t=el('div',{className:'seg'});
if(S.photo)f.style.backgroundImage=`url(${S.photo})`;else f.textContent=(S.name[0]||'+').toUpperCase();
const upd=()=>n.textContent=S.name||'Seu nome';upd();
i.oninput=()=>{S.name=i.value;upd();save();look()};
dlg.append(f,n,el('p',{textContent:'Toque na foto para trocar'}),i,t);
for(const [txt,v] of [['Darcula','pycharm'],['Escuro','dark'],['Claro','light']]){const b=add(txt,()=>{S.theme=v;S.light=v==='light';save();look();show('me')},t);if(tema()===v)b.className='on'}
add('Pronto',()=>dlg.close()).className='ok'};
