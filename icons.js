const ICO={edit:'M4 20h4L19 9l-4-4L4 16z',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',plus:'M12 5v14M5 12h14',up:'M12 15V4M7 9l5-5 5 5M5 20h14',down:'M12 4v11M7 10l5 5 5-5M5 20h14'};
function iconBtn(k,t,fn,where){const b=btn('',fn,where);b.innerHTML=`<svg viewBox="0 0 24 24"><path d="${ICO[k]}"/></svg>${t}`;b.ariaLabel=t||(k==='edit'?'Renomear':'Apagar');return b}
const titulo=t=>dlg.append(Object.assign(document.createElement('h3'),{textContent:t,className:'tit'}));
const small=t=>Object.assign(document.createElement('small'),{textContent:t});
