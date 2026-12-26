MENUS.me=()=>{
dlg.className='perfil';
const el=(t,p,...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
const pick=()=>$('#pic').click();
const f=el('button',{id:'foto',ariaLabel:'Trocar foto',onclick:pick});
const inicial=()=>{if(S.name)f.textContent=S.name[0].toUpperCase();else f.innerHTML=svg('user')};
if(S.photo)f.style.backgroundImage=`url(${S.photo})`;else inicial();
const n=el('h2'),upd=()=>n.textContent=S.name||'Seu nome';upd();
const acts=el('div',{className:'pf-acts'});
btn(S.photo?'Trocar foto':'Adicionar foto',pick,acts);
if(S.photo)btn('Remover foto',()=>{S.photo='';save();look();show('me')},acts);
const stat=(v,t)=>el('div',{},el('b',{textContent:v}),el('span',{textContent:t}));
const i=el('input',{placeholder:'Escreva seu nome',value:S.name,maxLength:30});
i.oninput=()=>{S.name=i.value;upd();if(!S.photo)inicial();save();look()};
const temas=el('div',{className:'pf-temas'});
for(const [txt,v,a,b] of [['Darcula','pycharm','#151823','#2e344a'],['Escuro','dark','#1e1f22','#393b40'],['Claro','light','#ffffff','#dfe1e5']]){
const o=btn(txt,()=>{S.theme=v;S.light=v==='light';save();look();show('me')},temas);
const m=el('i');m.style.background=`linear-gradient(135deg,${a} 55%,${b} 55%)`;o.prepend(m);
o.ariaPressed=String(tema()===v)}
dlg.append(el('h3',{textContent:'Meu perfil'}),
el('div',{className:'pf-card'},f,el('div',{},n,el('p',{textContent:'Programando em Python'}))),acts,
el('div',{className:'pf-stats'},stat(Object.keys(S.files).length,'Arquivos'),stat(S.runs||0,'Execuções')),
el('label',{textContent:'Nome'},i),el('p',{className:'pf-lab',textContent:'Tema'}),temas);
add('Pronto',()=>dlg.close()).className='ok'};
