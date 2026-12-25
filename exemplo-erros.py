try:
    n = int(input("Um número: "))
    print(10 / n)
except ValueError:
    print("Isso não é número")
except ZeroDivisionError:
    print("Não divida por zero")
