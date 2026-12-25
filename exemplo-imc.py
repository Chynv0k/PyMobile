peso = float(input("Peso em kg: "))
altura = float(input("Altura em metros (ex: 1.70): "))
imc = peso / altura ** 2
print(f"IMC: {imc:.1f}")
if imc < 18.5:
    print("Abaixo do peso")
elif imc < 25:
    print("Peso normal")
else:
    print("Acima do peso")
