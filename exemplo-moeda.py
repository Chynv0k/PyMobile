import random

escolha = input("Cara ou coroa? ").strip().lower()
sorteio = random.choice(["cara", "coroa"])
print("Saiu", sorteio)
print("Você ganhou!" if escolha == sorteio else "Você perdeu!")
