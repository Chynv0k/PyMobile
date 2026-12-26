texto = input("Mensagem: ")
segredo = ""
for c in texto.lower():
    if "a" <= c <= "z":
        c = chr((ord(c) - 97 + 3) % 26 + 97)
    segredo += c
print("Cifrada:", segredo)
