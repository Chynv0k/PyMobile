const NOMES={
  ola:['Olá, mundo','Seu primeiro print() na tela'],
  nome:['Perguntar o nome','Usa input() para ler texto do usuário'],
  soma:['Somar dois números','Lê dois números e mostra o resultado'],
  idade:['Maior de idade','Testa condições com if e else'],
  tabuada:['Tabuada','Gera a tabuada usando loop for'],
  listas:['Listas e média','Guarda notas em lista e calcula a média'],
  funcao:['Funções','Cria e chama funções com def'],
  adivinhe:['Jogo de adivinhar','Mini jogo usando números aleatórios'],
  pares:['Números pares','Filtra números pares com resto (%)'],
  contagem:['Contagem regressiva','Conta de trás para frente com while'],
  dicionario:['Dicionário','Organiza dados em chave e valor'],
  palindromo:['Palíndromo','Verifica se a palavra é igual invertida'],
  classe:['Classes','Introdução à programação orientada a objetos'],
  erros:['Tratar erros','Evita travar o app com try e except']
};
MENUS.learn=()=>{
  titulo('Exemplos');
  const sub=document.createElement('p');sub.className='tit-sub';sub.textContent='Toque em um exemplo para abrir no editor';dlg.append(sub);
  for(const k of EX){
    const [nome,desc]=NOMES[k]||[k,''];
    const d=line();d.className='l card';
    btn('',()=>example(k),d).append(nome,small(`${k}.py · ${desc}`));
  }
};
