const $=s=>document.querySelector(s),ed=$('#ed'),con=$('#con'),dlg=$('#dlg');
let S={files:{'main.py':'nome = input("Qual é o seu nome? ")\nprint("Olá,", nome)\n'},cur:'main.py',name:'',photo:'',runs:0,f:15,light:false};
try{Object.assign(S,JSON.parse(localStorage.pymobile||'{}'))}catch(e){}
const save=()=>{try{localStorage.pymobile=JSON.stringify(S)}catch(e){say('\nSem espaço para salvar. Exporte seus arquivos.\n','err')}};
