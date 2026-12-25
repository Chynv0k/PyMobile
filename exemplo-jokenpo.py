from random import choice
opcoes = ["pedra", "papel", "tesoura"]
voce = input("pedra, papel ou tesoura? ").lower()
pc = choice(opcoes)
print("Computador:", pc)
vence = {"pedra": "tesoura", "papel": "pedra", "tesoura": "papel"}
if voce not in opcoes:
    print("Jogada inválida")
elif voce == pc:
    print("Empate")
elif vence[voce] == pc:
    print("Você venceu!")
else:
    print("Você perdeu")
