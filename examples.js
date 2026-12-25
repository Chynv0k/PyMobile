const EX=['adivinhe', 'classe', 'contagem', 'dicionario', 'erros', 'funcao', 'idade', 'listas', 'nome', 'ola', 'palindromo', 'pares', 'soma', 'tabuada'];
const example=async n=>{try{const r=await fetch(`exemplo-${n}.py`);if(!r.ok)throw 0;create(await r.text(),n)}catch(e){alert('Não consegui abrir o exemplo. Confira a internet.')}};
