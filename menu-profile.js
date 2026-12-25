MENUS.me=()=>{
const f=document.createElement('div'),n=document.createElement('h2'),i=document.createElement('input'),p=document.createElement('p');
f.id='foto';f.tabIndex=0;if(S.photo)f.style.backgroundImage=`url(${S.photo})`;else f.textContent='👤';f.onclick=()=>$('#pic').click();
n.textContent=S.name||'Seu nome';i.placeholder='Escreva seu nome';i.value=S.name;
i.oninput=()=>{S.name=i.value;n.textContent=S.name||'Seu nome';save();look()};
p.textContent=`${S.runs} execuções, ${Object.keys(S.files).length} arquivos`;
dlg.append(f,n,i,p);add('Escolher foto da galeria',()=>$('#pic').click())};
