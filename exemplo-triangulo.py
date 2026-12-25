linhas = int(input("Quantas linhas? "))
for i in range(1, linhas + 1):
    print(" " * (linhas - i) + "*" * (2 * i - 1))
