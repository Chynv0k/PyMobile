notas = []
for i in range(1, 4):
    notas.append(float(input(f"Nota {i}: ")))
media = sum(notas) / len(notas)
print(f"Média: {media:.1f}")
print("Aprovado" if media >= 7 else "Recuperação")
