function say(t,c){const s=document.createElement('span');s.textContent=t;if(c)s.className=c;con.append(s);while(con.childNodes.length>600)con.firstChild.remove();con.scrollTop=con.scrollHeight}
$('#clear').onclick=()=>{if(!busy)con.textContent=''};
