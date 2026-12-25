const bar=document.createElement('div');bar.id='sug';bar.className='row';$('#code').before(bar);
const nb=(t,fn,id)=>{const b=btn(t,fn,bar);b.id=id;b.onpointerdown=b.onmousedown=e=>e.preventDefault();return b};
nb('Limpar comando',()=>{const v=ed.value,f=S.cur;if(!v)return;ed.value='';ed.oninput();aviso('Código apagado',()=>{if(!(f in S.files))return;open(f);ed.value=v;ed.oninput()})},'limpar');
function aviso(t,fn){$('#aviso')?.remove();const d=document.createElement('div');d.id='aviso';d.textContent=t;document.body.append(d);const x=btn('Desfazer',()=>{d.remove();fn()},d);x.onpointerdown=x.onmousedown=e=>e.preventDefault();setTimeout(()=>d.remove(),6000)}
const seta=nb('',()=>{S.dicas=S.dicas===false;save();ghost()},'seta');
const MOD=['print("Hello, World!")','name = input("Digite seu nome: ")','nome = input("Digite seu nome: ")','n1 = int(input("Digite um número: "))','n2 = int(input("Digite outro número: "))','num = int(input("Digite um número: "))','idade = int(input("Digite sua idade: "))','input("Digite algo: ")','int(input("Digite um número: "))','float(input("Digite um valor: "))','if idade >= 18:','elif idade >= 12:','else:','for i in range(1, 11):','while True:','def saudacao(nome):','return ','import random','lista = [1, 2, 3]','break','continue','n1 = float(input("Digite um número: "))','nota = float(input("Digite a nota: "))','peso = float(input("Digite seu peso: "))','altura = float(input("Digite sua altura: "))','preco = float(input("Digite o preço: "))','for item in lista:','for letra in palavra:','while x > 0:','def somar(a, b):','def main():','from random import randint','from math import sqrt','import math','import time','numero = randint(1, 10)','soma = 0','contador = 0','contador += 1','frutas = ["uva", "maçã", "banana"]','aluno = {"nome": "Ana", "nota": 9}','try:','except ValueError:','class Pessoa:','time.sleep(1)','lista.append()','lista.sort()'];
seta.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l6 6-6 6M13 6l6 6-6 6"/></svg>';
for(const b of[$('#run'),$('#clear')])b.onpointerdown=b.onmousedown=e=>e.preventDefault();
let sug=null;
function calc(){const v=ed.value,p=ed.selectionStart;if(p!==ed.selectionEnd)return;
const a=v.slice(0,p).lastIndexOf('\n')+1,linha=v.slice(a,p),resto=v.slice(p).split('\n')[0];
if(!/^[)\]}"']*$/.test(resto))return;
const ind=linha.match(/^ */)[0],txt=linha.slice(ind.length);if(!txt||txt[0]==='#')return;
const antes=v.slice(0,a),vars=[...new Set([...antes.matchAll(/^ *([A-Za-z_]\w*) *=(?!=)/gm),...antes.matchAll(/def (\w+)/g)].map(m=>m[1]))],tem=x=>vars.includes(x),din=[];
if(tem('n1')&&tem('n2'))din.push(tem('soma')?'print(f"A soma entre {n1} e {n2} é {soma}")':'soma = n1 + n2');
if(tem('n1')&&tem('n2'))din.push('print(n1 + n2)','media = (n1 + n2) / 2','if n1 > n2:');
if(tem('nota'))din.push('if nota >= 7:');if(tem('num'))din.push('if num % 2 == 0:');if(tem('lista'))din.push('for item in lista:','print(len(lista))');
if(tem('nome'))din.push('print(f"Olá, {nome}!")');
const m=[...din,...MOD.filter(x=>!tem(x.match(/^(\w+) =/)?.[1])),...[...vars].reverse().map(x=>`print(${x})`)].find(x=>x.startsWith(txt)&&x!==txt&&x!==txt+resto);
if(m){const r=m.slice(txt.length);return{de:a+ind.length,ate:p+resto.length,novo:m,ver:resto&&r.endsWith(resto)?r.slice(0,-resto.length):r}}
const w=txt.match(/[A-Za-z_]\w*$/)?.[0];if(!w||(txt.match(/["']/g)||[]).length%2&&!/\{\w*$/.test(txt))return;
const c=[...vars,'print()','input()','int()','float()','str()','len()','range()','True','False','None'].find(c=>c.startsWith(w)&&c!==w&&c!==w+'()');
if(c)return{de:p-w.length,ate:p,novo:c,ver:c.slice(w.length)}}
function ghost(){document.querySelectorAll('.gh,.tabk').forEach(e=>e.remove());document.querySelectorAll('.ln[style]').forEach(e=>e.removeAttribute('style'));
const on=S.dicas!==false;seta.classList.toggle('off',!on);const li=ed.value.slice(0,ed.selectionStart).split('\n').length-1;[...$('#hl').children].forEach((l,i)=>l.classList.toggle('cur',i===li));seta.ariaLabel=on?'Fechar sugestões':'Abrir sugestões';
sug=on?calc():null;if(!sug||!sug.ver)return;
const b=ed.value.slice(0,ed.selectionStart).split('\n'),ln=$('#hl').children[b.length-1];let col=b.pop().length,n;
const w=document.createTreeWalker(ln,4);while((n=w.nextNode())&&col>n.length)col-=n.length;if(!n)return;
const h=ln.offsetHeight,r=document.createRange(),f=document.createDocumentFragment();r.setStart(n,col);
for(const[c,t]of[['gh',sug.ver],['tabk','Tab']]){const s=document.createElement('span');s.className=c;s.textContent=t;f.append(s)}
r.insertNode(f);ln.style.marginBottom=h-ln.offsetHeight+'px'}
function aceitar(){const s=sug;if(!s)return;ed.focus();ed.setSelectionRange(s.de,s.ate);type(s.novo);if(s.novo.endsWith('()')){const p=ed.selectionStart-1;ed.setSelectionRange(p,p)}}
function usarTab(){if(sug&&sug.ver)return aceitar();const p=ed.selectionStart;if(p===ed.selectionEnd&&/[)\]}"']/.test(ed.value[p]||'x')){ed.focus();ed.setSelectionRange(p+1,p+1)}else type('    ')}
for(const ev of['touchstart','mousedown'])ed.addEventListener(ev,e=>{const q=e.touches?.[0]||e;if([...document.querySelectorAll('.gh,.tabk')].some(el=>[...el.getClientRects()].some(r=>q.clientX>=r.left-4&&q.clientX<=r.right+4&&q.clientY>=r.top-4&&q.clientY<=r.bottom+4))){e.preventDefault();aceitar()}},{passive:false});
document.addEventListener('selectionchange',()=>{if(document.activeElement===ed)ghost()});
for(const n of['focus','blur'])ed.addEventListener(n,ghost);
ghost();
