agenda = {}
while True:
    nome = input("Nome (Enter para sair): ")
    if not nome:
        break
    agenda[nome] = input("Telefone: ")
for nome, fone in sorted(agenda.items()):
    print(nome, "-", fone)
