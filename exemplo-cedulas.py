valor = int(input("Valor do saque: "))
for nota in [100, 50, 20, 10, 5, 2, 1]:
    if valor >= nota:
        print(valor // nota, "x R$", nota)
        valor %= nota
