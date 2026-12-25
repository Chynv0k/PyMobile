const EX=['adivinhe', 'classe', 'contagem', 'dicionario', 'erros', 'funcao', 'idade', 'listas', 'nome', 'ola', 'palindromo', 'pares', 'soma', 'tabuada'];
const example=async n=>create(await(await fetch(`exemplo-${n}.py`)).text(),n);
