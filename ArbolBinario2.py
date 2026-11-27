class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.izquierda = None
        self.derecha = None

def imprimir_arbol(nodo, nivel=0, prefijo="Raiz "):
    if nodo is not None:
        print("   "* nivel + prefijo +str(nodo.valor))
        imprimir_arbol(nodo.izquierda, nivel + 1, "Izquierda: ")
        imprimir_arbol(nodo.derecha, nivel + 1, "Derecha: ")

valor1 = input("Da el valor de la raíz ")
raiz = Nodo(valor1)
actual = raiz
nivel = 0
terminar = 0

while terminar == 0:
    print("Nivel actual: " + str(nivel))
    elegir = input("Elige si creas un hijo (i)zquierdo, (d)erecho o si te vas al (s)iguiente nodo, o si (t)erminas ")
    if elegir == "i":
        valor = input("escribe el valor ")
        actual.izquierda = Nodo(valor)
        ultima = elegir
    if elegir == "d":
        valor = input("escribe el valor ")
        actual.derecha = Nodo(valor)
        ultima = elegir
    if elegir == "s":
        nivel = nivel + 1
        if ultima == "i":
            actual = actual.izquierda
        if ultima == "d":
            actual = actual.derecha
    if elegir == "t":
        terminar = 1
        imprimir_arbol(actual) 