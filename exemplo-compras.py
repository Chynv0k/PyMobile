compras = []
while True:
    item = input("Item (vazio para terminar): ")
    if not item:
        break
    compras.append(item)
for i, item in enumerate(compras, 1):
    print(i, item)
