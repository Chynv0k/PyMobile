MENUS.guide=()=>{titulo('Guia de Python');for(const [i,[t,d,c]] of GUIA.entries()){const [x,s,p,pre]=['details','summary','p','pre'].map(n=>document.createElement(n));s.innerHTML=`<b>${i+1}</b>${t}`;p.textContent=d;pre.innerHTML=colorir(c);x.append(s,p,pre);btn('Testar no editor',()=>create(c+'\n','guia'),x).className='ok';dlg.append(x)}};

