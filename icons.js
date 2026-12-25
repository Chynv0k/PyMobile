const ICO={edit:'M4 20h4L19 9l-4-4L4 16z',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',plus:'M12 5v14M5 12h14',up:'M12 15V4M7 9l5-5 5 5M5 20h14',down:'M12 4v11M7 10l5 5 5-5M5 20h14'};
function iconBtn(k,t,fn,where){const b=btn('',fn,where);b.innerHTML=`<svg viewBox="0 0 24 24"><path d="${ICO[k]}"/></svg>${t}`;b.ariaLabel=t||(k==='edit'?'Renomear':'Apagar');return b}
Object.assign(ICO,{user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',file:'M6 3h8l4 4v14H6zM14 3v4h4',code:'M8 7l-5 5 5 5M16 7l5 5-5 5',book:'M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14',play:'M8 5l11 7-11 7z',loop:'M17 3l3 3-3 3M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 01-3 3H4',box:'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8'});
const svg=k=>`<svg viewBox="0 0 24 24"><path d="${ICO[k]}"/></svg>`;
const titulo=(t,sub,k)=>{const h=document.createElement('div');h.className='tit';h.innerHTML=(k?`<i class="ico">${svg(k)}</i>`:'')+'<div><h3></h3><p></p></div>';h.querySelector('h3').textContent=t;h.querySelector('p').textContent=sub||'';dlg.append(h)};
const small=t=>Object.assign(document.createElement('small'),{textContent:t});
