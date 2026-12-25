import random
segredo = random.randint(1, 20)
while True:
    n = int(input("Chute de 1 a 20: "))
    if n == segredo:
        print("Acertou!")
        break
    print("Maior" if segredo > n else "Menor")
