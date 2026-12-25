class Cachorro:
    def __init__(self, nome):
        self.nome = nome
    def latir(self):
        print(self.nome, "diz au au")

Cachorro("Rex").latir()
