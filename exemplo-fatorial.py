n = int(input("Número: "))
resultado = 1
for i in range(2, n + 1):
    resultado *= i
print(f"{n}! = {resultado}")
