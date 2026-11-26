---
title: "Unidad 6: Vectores (arreglos unidimensionales)"
description: "Arreglos unidimensionales: declaración, recorrido, búsqueda y paso a funciones."
sidebar:
    order: 7
---

Un vector, también llamado arreglo, es una lista de valores del mismo tipo guardados en casillas consecutivas. Imagina un estacionamiento con casillas numeradas: cada casilla guarda un valor y tiene un número llamado **índice**.

En esta guía, “vector” significa arreglo de tamaño fijo, como en la prueba diagnóstica del curso. No lo confundas con la clase `std::vector`, que se estudiará más adelante.

### 6.1 Declarar y usar un arreglo

```cpp
int notas[5];          // 5 casillas con índices 0, 1, 2, 3 y 4
notas[0] = 80;         // primera casilla
notas[1] = 95;
notas[4] = 70;         // última casilla
cout << notas[1] << endl;    // 95
```

- El tamaño va entre corchetes en la declaración: `notas[5]`.
- Los índices empiezan en **0**. Un arreglo de tamaño 5 tiene índices del 0 al 4.
- Usar un índice fuera de rango, como `notas[5]`, es un error grave. El programa lee o escribe memoria que no le pertenece, y el compilador muchas veces no lo advierte.

### 6.2 Inicializar un arreglo

```cpp
int pares[4] = {2, 4, 6, 8};
int ceros[4] = {0};    // todas las casillas valen 0
```

Un arreglo sin inicializar contiene basura, igual que una variable.

### 6.3 Recorrer un arreglo

Recorrer un arreglo significa visitar cada casilla, normalmente con un `for`.

```cpp
int datos[5] = {3, 7, 1, 9, 4};

for (int i = 0; i < 5; i++) {
    cout << "Posición " << i << ": " << datos[i] << endl;
}
```

La regla es sencilla: con un arreglo de tamaño `n`, el último índice válido es `n - 1`. Por eso el ciclo usa `i < n`, nunca `i <= n`. Ese error aparece con frecuencia y produce resultados impredecibles.

### 6.4 Sumar, contar y buscar el máximo

```cpp
int datos[5] = {3, 7, 1, 9, 4};
int suma = 0;
int maximo = datos[0];    // empezamos con el primer valor, no con 0

for (int i = 0; i < 5; i++) {
    suma += datos[i];
    if (datos[i] > maximo) {
        maximo = datos[i];
    }
}

cout << "Suma: " << suma << endl;       // 24
cout << "Máximo: " << maximo << endl;   // 9
```

El máximo empieza con `datos[0]` porque, si todos los valores fueran negativos, un 0 inicial daría un resultado incorrecto.

### 6.5 Buscar un valor

```cpp
int datos[5] = {3, 7, 1, 9, 4};
int buscado = 9;
int posicion = -1;    // -1 significa “no encontrado”

for (int i = 0; i < 5; i++) {
    if (datos[i] == buscado) {
        posicion = i;
        break;            // detiene el ciclo al encontrarlo
    }
}
```

Al terminar, `posicion` vale 3. Si el valor no existiera, seguiría valiendo -1.

### 6.6 Pasar un arreglo a una función

```cpp
void duplicar(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        arr[i] = arr[i] * 2;
    }
}

int main() {
    int valores[3] = {1, 2, 3};
    duplicar(valores, 3);
    for (int i = 0; i < 3; i++) {
        cout << valores[i] << " ";
    }
    cout << endl;
    return 0;
}
```

**Salida:** `2 4 6`

Observa tres cosas:

1. En la llamada, el arreglo se escribe solo con su nombre: `duplicar(valores, 3)`.
2. El arreglo no sabe cuántas casillas tiene, así que el tamaño viaja en otro parámetro.
3. A diferencia de un `int` (sección 5.3), el arreglo original sí cambia. La función trabaja directamente sobre las casillas originales, no sobre una copia.

En [Unidad 13, sección 13.5](../unidad-13-punteros/#135-punteros-y-arreglos) entenderás por qué ocurre esto al estudiar punteros.

### 6.7 Trampas comunes

- **Índice fuera de rango:** `datos[5]` en un arreglo de 5 casillas es un error, aunque el compilador no siempre lo señale.
- **Olvidar el tamaño:** si pasas un arreglo a una función sin pasar también `n`, la función no sabe hasta dónde recorrerlo.
- **Comparar arreglos con ==:** en C++ básico, `if (a == b)` no compara el contenido de dos arreglos. Debes comparar casilla por casilla con un ciclo.

### 6.8 Ejercicios

★ **Ejercicio 6.1.** Declara un arreglo de cuatro enteros con los valores 10, 20, 30 y 40. Imprime cada valor en una línea.

★ **Ejercicio 6.2.** Pide cinco números al usuario, guárdalos en un arreglo y muestra cuántos de ellos son mayores que 10.

★★ **Ejercicio 6.3.** Usa el arreglo `{3, 7, 1, 9, 4}` y calcula su promedio con decimales.

_Pista:_ recuerda la sección 2.3. ¿Qué tipo debe tener el resultado y qué operando conviene usar en la división?

★★ **Ejercicio 6.4.** Escribe `int contarPares(int arr[], int n)`, que devuelva cuántos números pares hay en el arreglo. Llámala desde `main` con un arreglo de tu elección.

★★★ **Ejercicio 6.5.** Escribe `void invertir(int arr[], int n)`, que invierta el orden de los elementos sin usar un segundo arreglo.

_Pista:_ intercambia la primera casilla con la última, la segunda con la penúltima, y así sucesivamente. Para intercambiar dos valores necesitas una variable auxiliar, como en el ejercicio 2.2.

★★★ **Ejercicio 6.6.** Escribe `int buscar(int arr[], int n, int valor)`, que devuelva la posición donde está `valor` o -1 si no existe.

★★★ **Ejercicio 6.7. Caza de errores.** El siguiente programa tiene dos errores. Encuéntralos, explica cada uno y corrígelos.

```cpp
int numeros[4] = {5, 10, 15, 20};
int suma;

for (int i = 0; i <= 4; i++) {
    suma += numeros[i];
}

cout << "Suma: " << suma << endl;
```
