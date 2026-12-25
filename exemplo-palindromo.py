p = input("Uma palavra: ").lower()
print("É palíndromo" if p == p[::-1] else "Não é")
