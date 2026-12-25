valor = float(input("Valor da compra: "))
taxa = 0.10 if valor >= 100 else 0.05
print(f"Total: R$ {valor * (1 - taxa):.2f}")
