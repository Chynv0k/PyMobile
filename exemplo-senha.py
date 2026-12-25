for tentativa in range(3):
    if input("Senha: ") == "python":
        print("Acesso liberado")
        break
    print("Senha errada")
else:
    print("Acesso bloqueado")
