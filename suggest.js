const SN=[['print','print("|")'],['input','input("|")'],['name = input','name = input("|")'],['int','int(|)'],['int_input','int(input("|"))'],['float','float(|)'],['str','str(|)'],['len','len(|)'],['range','range(|)'],['if','if |:'],['elif','elif |:'],['else','else:'],['for','for i in range(|):'],['while','while |:'],['def','def |():'],['return','return '],['import','import '],['break','break'],['True','True'],['False','False'],['sum','sum(|)'],['append','append(|)']];
const bar=document.createElement('div');bar.id='sug';bar.className='row';$('#code').before(bar);
let first=null;
function put(t,del=0){const a=ed.selectionStart-del,i=t.indexOf('|');ed.setSelectionRange(a,ed.selectionEnd);type(t.replace('|',''));if(i>=0)ed.setSelectionRange(a+i,a+i);suggest()}
function quotes(){const s=ed.selectionStart,e=ed.selectionEnd;if(e>s)return type(`"${ed.value.slice(s,e)}"`);
const m=ed.value.slice(0,s).match(/\(([^()"'=+,\n]+)$/);if(m)put(`"${m[1]}"`,m[1].length);else put('"|"')}
function suggest(){const before=ed.value.slice(0,ed.selectionStart).split('\n').pop(),word=before.match(/[A-Za-z_]\w*$/)?.[0]||'';
const vars=[...new Set([...ed.value.matchAll(/^\s*([A-Za-z_]\w*)\s*=(?!=)/gm),...ed.value.matchAll(/def (\w+)/g)].map(m=>m[1]))].map(v=>[v,v]);
const list=word?[...SN,...vars].filter(([k,t])=>k.startsWith(word)&&t!==word):!before.trim()?SN.filter(([k])=>/^(print|input|name|if|for|while|def)/.test(k)):vars;
first=word&&list[0]?[list[0][1],word.length]:null;
bar.innerHTML='';
const b=(t,fn,c)=>{const x=btn(t,fn,bar);x.onmousedown=x.onpointerdown=e=>e.preventDefault();x.className=c};
if(/[fF]("[^"]*|'[^']*)$/.test(before)){const br=/\{\w*$/.test(before);if(!br)b('{ } chaves',()=>put('{|}'),'go');for(const [v] of vars)b(br?v:`{${v}}`,()=>br?put(v,word.length):put(`{${v}}`),'tip');b('sair →',()=>{const p=ed.selectionStart+1;ed.focus();ed.setSelectionRange(p,p);suggest()},'');first=null;return}
if(/\($/.test(before)){b('" "  colocar aspas',quotes,'go');b('f" "',()=>put('f"|"'),'tip')}else b('" " aspas',quotes,'fix');b('( )',()=>put('(|)'),'fix');
for(const [k,t] of list.slice(0,8))b(t.replace('|',''),()=>put(t,word.length),'tip');
b('sair →',()=>{const p=ed.selectionStart+1;ed.focus();ed.setSelectionRange(p,p);suggest()},'')}
document.addEventListener('selectionchange',()=>{if(document.activeElement===ed)suggest()});
for(const n of ['input','focus','click'])ed.addEventListener(n,suggest);
ed.addEventListener('keydown',e=>{if(e.key==='Tab'&&first){e.preventDefault();e.stopImmediatePropagation();put(...first)}},true);
suggest();
