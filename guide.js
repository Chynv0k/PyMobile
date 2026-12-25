MENUS.guide=()=>{titulo('Guia de Python');for(const [t,d,c] of GUIA){const [x,s,p,pre]=['details','summary','p','pre'].map(n=>document.createElement(n));s.textContent=t;p.textContent=d;pre.textContent=c;x.append(s,p,pre);btn('Testar no editor',()=>create(c+'\n','guia'),x).className='ok';dlg.append(x)}};
btn('📖 Guia',()=>show('guide'),$('#run').parentNode);
