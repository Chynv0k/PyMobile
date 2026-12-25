MENUS.guide=()=>{titulo('Guia de Python',GUIA.length+' lições curtas, com código para testar','book');
for(const [i,[t,d,c]] of GUIA.entries()){const [x,s,p,pre]=['details','summary','p','pre'].map(n=>document.createElement(n));
x.style.setProperty('--c',['#57965c','#3574f0','#8f5bd6','#c77d35'][(i/3|0)%4]);s.innerHTML=`<i class="ico">${i+1}</i><span>${t}</span>`;p.textContent=d;pre.innerHTML=colorir(c);x.append(s,p,pre);btn('▶ Testar no editor',()=>create(c+'\n','guia'),x).className='ok';dlg.append(x)}};
