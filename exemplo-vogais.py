texto = input("Digite uma frase: ").lower()
total = sum(1 for letra in texto if letra in "aeiouáéíóúâêôãõ")
print("Vogais:", total)
