const GUIA=[
['Mostrar na tela','print() escreve no console. Texto vai entre aspas.','print("Olá!")'],
['Variáveis','Uma variável guarda um valor com um nome.','idade = 20\nprint(idade)'],
['Perguntar','input() espera você digitar e devolve um texto.','nome = input("Seu nome: ")\nprint("Oi", nome)'],
['Números','int() transforma em número inteiro e float() em número com vírgula (use ponto).','n1 = int(input("N1: "))\nn2 = int(input("N2: "))\nprint(n1 + n2)'],
['Texto com f e chaves','Com f antes das aspas, o que está entre chaves vira o valor da variável.','soma = 2 + 3\nprint(f"A soma é {soma}!")'],
['Contas','+ soma, - subtrai, * multiplica, / divide, // divisão inteira, % resto, ** potência.','print(7 // 2, 7 % 2, 2 ** 3)'],
['Decisões','if, elif e else escolhem o caminho. Não esqueça os dois-pontos.','nota = 7\nif nota >= 7:\n    print("Aprovado")\nelif nota >= 5:\n    print("Recuperação")\nelse:\n    print("Reprovado")'],
['Repetir com for','Repete uma quantidade certa de vezes.','for i in range(1, 6):\n    print(i)'],
['Repetir com while','Repete enquanto a condição for verdadeira.','x = 3\nwhile x > 0:\n    print(x)\n    x -= 1'],
['Listas','Guardam vários valores. A primeira posição é 0.','frutas = ["uva", "maçã"]\nfrutas.append("kiwi")\nprint(frutas[0], len(frutas))'],
['Funções','def cria um comando seu, para reusar.','def dobro(x):\n    return x * 2\n\nprint(dobro(5))'],
['Espaços importam','O que fica dentro de if, for, while e def começa com 4 espaços.','if True:\n    print("dentro")\nprint("fora")']];
GUIA.push(
['Comentários','Tudo depois de # é anotação sua: o Python ignora.','# isto é um comentário\nprint("Oi")'],
['Converter tipos','str(), int() e float() mudam o tipo de um valor.','idade = 16\nprint("Tenho " + str(idade) + " anos")'],
['Dicionários','Guardam pares de chave e valor.','aluno = {"nome": "Ana", "nota": 9}\nprint(aluno["nome"], aluno["nota"])'],
['Tratar erros','try tenta executar; except cuida do erro sem travar o programa.','try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Não dá para dividir por zero")'],
['Sortear','O módulo random sorteia números e itens.','from random import randint, choice\nprint(randint(1, 10))\nprint(choice(["sim", "não"]))']);
