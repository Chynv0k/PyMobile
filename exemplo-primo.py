n = int(input("Número: "))
primo = n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))
print("É primo" if primo else "Não é primo")
