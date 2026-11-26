---
title: "Unidad 11: Recursividad"
description: "Funciones que se llaman a sí mismas: caso base, caso recursivo, pila de llamadas, traza y comparación con iteración."
sidebar:
    order: 13
---

> **Se apoya en:** Unidad 3 (Decisiones) y Unidad 5 (Funciones). La recursividad se construye directamente sobre `if`, parámetros y `return`. Si te cuesta seguir un ejemplo, el problema suele estar en un piso de abajo: repasa esas unidades antes de continuar.

Hasta ahora, cuando necesitabas repetir una tarea usabas ciclos (`for`, `while`, `do-while`). En esta unidad conocerás otra forma de expresar repetición y de descomponer problemas: la **recursividad**.

### 11.1 Qué es la recursividad

Una función recursiva es **una función que se invoca a sí misma**, pero con un problema cada vez más pequeño, hasta llegar a un caso tan simple que la respuesta es obvia.

Piensa en cómo definirías subir una escalera de `n` escalones:

- Si estás en el escalón 0, ya llegaste (no haces nada más).
- Si te faltan `n` escalones, das un paso y te queda el mismo problema, pero con `n - 1` escalones.

En programación existen dos formas de recursividad:

- **Recursividad directa:** una función `f` se llama a sí misma dentro de su propio cuerpo. Es la que usarás casi siempre y la que trabajaremos en esta unidad.
- **Recursividad indirecta:** una función `A` llama a `B`, y `B` vuelve a llamar a `A`. El principio es el mismo, pero el ciclo de llamadas pasa por dos o más funciones.

### 11.2 Las dos piezas: caso base y caso recursivo

Toda función recursiva correcta necesita **al menos un caso base** y **al menos un caso recursivo**:

1. **Caso base:** es un `if` que detecta el problema más pequeño y devuelve la respuesta directamente, sin volver a llamar a la función. **Sin caso base, la recursión nunca termina.**
2. **Caso recursivo:** reduce el problema a una versión más pequeña y vuelve a llamar a la función, acercándose paso a paso al caso base.

El ejemplo clásico es el **factorial** de un número natural `n`, escrito `n!`. Por definición matemática:

- `n! = 1` si `n <= 1` (caso base: `0! = 1` y `1! = 1`).
- `n! = n · (n - 1)!` si `n > 1` (caso recursivo).

Esa definición se traduce casi palabra por palabra a C++:

```cpp
#include <iostream>
using namespace std;

int factorial(int n) {
    if (n <= 1) {                     // caso base
        return 1;
    }
    return n * factorial(n - 1);      // caso recursivo
}

int main() {
    cout << "5! = " << factorial(5) << endl;
    return 0;
}
```

**Salida:**

```
5! = 120
```

Compáralo con la versión iterativa que escribiste en el Ejercicio 5.4:

```cpp
int factorialIterativo(int n) {
    int resultado = 1;
    for (int i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}
```

Ambas funciones calculan exactamente lo mismo:

- La versión **iterativa** mantiene un acumulador (`resultado`) y un contador (`i`) que avanza en un ciclo.
- La versión **recursiva** no declara variables auxiliares ni ciclos: expresa directamente la recurrencia `n! = n · (n - 1)!` y se detiene cuando `n <= 1`.

### 11.3 La pila de llamadas

¿Cómo recuerda C++ qué multiplicación quedó pendiente en cada llamada? Usa una estructura de memoria llamada **pila de llamadas** (*call stack*).

Imagina un juego de **muñecas rusas** (matrioshkas): para llegar a la muñeca más pequeña debes abrir una por una, dejando las demás abiertas en espera. Cuando encuentras la última, empiezas a cerrarlas en orden inverso hasta armar la más grande.

Cada vez que llamas a `factorial`, C++ **apila** un marco con su propia copia del parámetro `n`. Cuando llega al caso base, empieza a **desapilar** y a devolver resultados hacia arriba. Así se ve `factorial(4)`:

```text
Apilar (bajada):                         Desapilar (subida):

factorial(4) -> 4 * factorial(3)   ──┐   factorial(4) devuelve 4 * 6 = 24
  factorial(3) -> 3 * factorial(2)   │     factorial(3) devuelve 3 * 2 = 6
    factorial(2) -> 2 * factorial(1) │       factorial(2) devuelve 2 * 1 = 2
      factorial(1) -> caso base!   ──┘         factorial(1) devuelve 1
```

Para comprobar si entiendes una función recursiva, haz siempre su **tabla de traza (corrida en frío)** sobre papel antes de compilarla. Esta es la traza completa de `factorial(4)`:

| Paso | Fase | Llamada activa | Valor de `n` | Acción o expresión pendiente | Valor devuelto |
| --- | --- | --- | --- | --- | --- |
| 1 | Apilar | `factorial(4)` | `4` | `4 <= 1` es falso; espera `4 * factorial(3)` | pendiente |
| 2 | Apilar | `factorial(3)` | `3` | `3 <= 1` es falso; espera `3 * factorial(2)` | pendiente |
| 3 | Apilar | `factorial(2)` | `2` | `2 <= 1` es falso; espera `2 * factorial(1)` | pendiente |
| 4 | Caso base | `factorial(1)` | `1` | `1 <= 1` es verdadero | `1` |
| 5 | Desapilar | `factorial(2)` | `2` | calcula `2 * 1` | `2` |
| 6 | Desapilar | `factorial(3)` | `3` | calcula `3 * 2` | `6` |
| 7 | Desapilar | `factorial(4)` | `4` | calcula `4 * 6` | `24` |

Observa algo clave de la Unidad 5 (sección 5.3): cada llamada tiene **su propia copia** de `n`. Cuando `factorial(3)` se ejecuta, el `n = 4` de la llamada anterior sigue guardado en la pila esperando su turno.

### 11.4 Ejemplos resueltos

#### Suma de dígitos

Si tienes el número `1234`, su último dígito es `1234 % 10` (`4`) y el resto del número es `1234 / 10` (`123`). Cuando queda un solo dígito (`n < 10`), la suma es el mismo `n`.

```cpp
#include <iostream>
using namespace std;

int sumaDigitos(int n) {
    if (n < 10) {
        return n;
    }
    return (n % 10) + sumaDigitos(n / 10);
}

int main() {
    cout << "Suma de dígitos de 1234: " << sumaDigitos(1234) << endl;
    cout << "Suma de dígitos de 7: " << sumaDigitos(7) << endl;
    return 0;
}
```

**Salida:**

```
Suma de dígitos de 1234: 10
Suma de dígitos de 7: 7
```

#### Sucesión de Fibonacci (dos llamadas recursivas)

Una función puede llamarse a sí misma **más de una vez**. En la sucesión de Fibonacci, cada término es la suma de los dos anteriores: `0, 1, 1, 2, 3, 5, 8, 13, ...`.

- Caso base: `fibonacci(0) = 0` y `fibonacci(1) = 1` (se resume en `if (n <= 1) return n;`).
- Caso recursivo: `fibonacci(n) = fibonacci(n - 1) + fibonacci(n - 2)`.

```cpp
#include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    for (int i = 0; i < 8; i++) {
        cout << fibonacci(i) << " ";
    }
    cout << endl;
    return 0;
}
```

**Salida:**

```
0 1 1 2 3 5 8 13 
```

#### Búsqueda binaria recursiva vs. iterativa

En la Unidad 6 buscaste un valor recorriendo el arreglo casilla por casilla. Si el arreglo está **ordenado**, puedes buscar mucho más rápido con **búsqueda binaria**: miras el elemento del centro (`medio`); si no es el buscado, descartas la mitad izquierda o la mitad derecha y repites en la mitad restante.

```cpp
#include <iostream>
using namespace std;

int busquedaRec(int v[], int dato, int ini, int fin) {
    if (ini > fin) {
        return -1;                                    // caso base: rango vacío
    }
    int medio = (ini + fin) / 2;
    if (v[medio] == dato) {
        return medio;                                 // caso base: encontrado
    }
    if (dato < v[medio]) {
        return busquedaRec(v, dato, ini, medio - 1);  // buscar en mitad izquierda
    }
    return busquedaRec(v, dato, medio + 1, fin);      // buscar en mitad derecha
}

int busquedaIter(int v[], int n, int dato) {
    int ini = 0;
    int fin = n - 1;
    while (ini <= fin) {
        int medio = (ini + fin) / 2;
        if (v[medio] == dato) {
            return medio;
        }
        if (dato < v[medio]) {
            fin = medio - 1;
        } else {
            ini = medio + 1;
        }
    }
    return -1;
}

int main() {
    int datos[7] = {4, 10, 15, 23, 38, 42, 50};
    cout << "Recursiva (23): índice " << busquedaRec(datos, 23, 0, 6) << endl;
    cout << "Iterativa (23): índice " << busquedaIter(datos, 7, 23) << endl;
    cout << "Recursiva (19): índice " << busquedaRec(datos, 19, 0, 6) << endl;
    return 0;
}
```

**Salida:**

```
Recursiva (23): índice 3
Iterativa (23): índice 3
Recursiva (19): índice -1
```

Fíjate en el paralelo entre ambas versiones: donde la versión iterativa actualiza `ini` o `fin` dentro del `while`, la versión recursiva pasa el nuevo rango `(ini, medio - 1)` o `(medio + 1, fin)` como argumentos de la siguiente llamada.

### 11.5 Recursividad vs. iteración

Toda función recursiva puede reescribirse con ciclos, y todo ciclo puede expresarse con recursividad. Entonces, ¿cuándo conviene cada una?

| Aspecto | Iteración (ciclos) | Recursividad |
| --- | --- | --- |
| Memoria | Usa memoria fija (solo sus variables locales). | Apila un marco por cada llamada activa. |
| Velocidad | Suele ser más rápida, sin costo de llamadas repetidas. | Tiene sobrecosto de apilar y desapilar llamadas. |
| Claridad | Directa para recorridos simples y acumuladores. | Muy compacta y clara en problemas con estructura recursiva. |

Un buen aviso sobre eficiencia es el **Fibonacci ingenuo** de la sección 11.4. Aunque el código tiene apenas cuatro líneas, recalcula los mismos valores una y otra vez: para hallar `fibonacci(5)` calcula `fibonacci(3)` dos veces y `fibonacci(2)` tres veces. Al crecer `n`, el número de llamadas se dispara de forma exponencial: con `n = 45` tarda segundos enteros, mientras que un ciclo `for` lo resuelve al instante.

Aun así, aprender a pensar recursivamente es indispensable. Más adelante verás algoritmos y estructuras donde la recursividad brilla con naturalidad: **divide y vencerás** (como la búsqueda binaria o el ordenamiento por mezcla), el recorrido de **árboles** y los problemas de **backtracking** (explorar caminos posibles y retroceder si no funcionan).

### 11.6 Trampas comunes

| Síntoma | Causa probable | Cómo corregirlo |
| --- | --- | --- |
| La recursión nunca termina y el programa se cierra solo. | Falta el caso base, o la llamada recursiva no se acerca al caso base (por ejemplo, llamar `factorial(n)` o `factorial(n + 1)` en vez de `factorial(n - 1)`). | Verifica que exista un `if` de salida y que cada llamada reduzca el problema hacia ese caso. |
| La función devuelve basura o un resultado inesperado. | Olvidaste escribir `return` delante de la llamada recursiva (por ejemplo, `factorial(n - 1);` en vez de `return n * factorial(n - 1);`). | Asegúrate de devolver el resultado en todas las ramas de la función. |
| El programa falla con desbordamiento de pila (*stack overflow*) en entradas grandes. | Hay demasiadas llamadas activas simultáneas en la pila (por recursión infinita o por una profundidad muy grande, como `suma(1000000)`). | Revisa el caso base; si el problema es legítimamente muy profundo y lineal, usa una versión iterativa. |

### 11.7 Ejercicios

★ **Ejercicio 11.1.** Escribe `int sumaHasta(int n)`, una función recursiva que devuelva la suma `1 + 2 + ... + n` para `n >= 1`. Pruébala desde `main` con `n = 5` y muestra el resultado.

_Pista:_ el caso base es `n <= 1` (devuelve `n`). En el caso recursivo, suma `n` con `sumaHasta(n - 1)`.

★ **Ejercicio 11.2.** Escribe `int potencia(int x, int y)`, una función recursiva que calcule `x` elevado a `y` para exponentes `y >= 0`, sin usar `pow`. Pruébala desde `main` con `2^5` y `3^0`.

_Pista:_ cualquier número elevado a `0` vale `1` (caso base). Si `y > 0`, `x^y = x * x^(y - 1)`.

★★ **Ejercicio 11.3.** Escribe `void escribeNumeros(int ini, int fin)`, una función recursiva que imprima los enteros desde `ini` hasta `fin` en orden ascendente (por ejemplo, de `3` a `7` imprime `3 4 5 6 7`). Luego escribe una segunda función `void escribeNumerosDesc(int ini, int fin)` que los imprima en orden descendente (`7 6 5 4 3`), cambiando únicamente si el `cout` ocurre antes o después de la llamada recursiva.

_Pista:_ el caso base es `if (ini > fin) return;`. Si imprimes `ini` antes de llamar con `ini + 1`, sale al bajar; si imprimes después, sale al desapilar.

★★ **Ejercicio 11.4.** El algoritmo de Euclides calcula el máximo común divisor (MCD) de dos enteros positivos usando esta propiedad: si `b == 0`, el MCD es `a`; si no, `mcd(a, b) = mcd(b, a % b)`. Escribe **dos funciones**: `int mcdRec(int a, int b)` (recursiva) y `int mcdIter(int a, int b)` (con un ciclo `while`). Comprueba desde `main` que ambas devuelven lo mismo para `(48, 18)` y `(35, 14)`.

_Pista:_ en la versión iterativa, mientras `b != 0`, guarda `a % b` en una variable `resto`, haz `a = b` y luego `b = resto`.

★★★ **Ejercicio 11.5.** Escribe `bool esPalindromo(string s, int ini, int fin)`, una función recursiva que devuelva `true` si la palabra `s` se lee igual de izquierda a derecha que de derecha a izquierda, y `false` en caso contrario. Pruébala desde `main` con `"ana"`, `"reconocer"` y `"hola"`.

_Pista:_ cuando `ini >= fin` ya no quedan parejas por revisar, así que devuelve `true`. Si `s[ini] != s[fin]`, devuelve `false`. En otro caso, comprueba la subcadena interior llamando con `ini + 1` y `fin - 1`.

★★★ **Ejercicio 11.6. Caza de errores y tabla de traza.** La siguiente función intenta sumar los `n` elementos de un arreglo de forma recursiva, pero tiene **dos errores**. Encuéntralos, explícalos y corrígelos. Luego, construye la **tabla de traza (corrida en frío)** de la función corregida para `arr = {4, 2, 7}` con `n = 3`.

```cpp
int sumaArreglo(int arr[], int n) {
    if (n == 0) {
        return 0;
    }
    arr[n - 1] + sumaArreglo(arr, n);
}
```
