---
title: "Unidad 9: La biblioteca cmath"
description: "La biblioteca cmath: raíces, potencias, redondeos y constantes."
sidebar:
    order: 10
---

La biblioteca `<cmath>` ofrece funciones matemáticas listas para usar, como raíces, potencias y redondeos. No necesitas programarlas tú: solo debes saber llamarlas.

Para usarlas, incluye la biblioteca al inicio del programa:

```cpp
#include <iostream>
#include <cmath>
using namespace std;
```

### 9.1 Funciones básicas

| Función          | Qué hace                               | Ejemplo      | Resultado |
| ---------------- | -------------------------------------- | ------------ | --------- |
| `sqrt(x)`        | raíz cuadrada                          | `sqrt(16)`   | `4`       |
| `pow(base, exp)` | potencia                               | `pow(2, 3)`  | `8`       |
| `floor(x)`       | redondea hacia abajo                   | `floor(2.7)` | `2`       |
| `ceil(x)`        | redondea hacia arriba                  | `ceil(2.1)`  | `3`       |
| `round(x)`       | redondea al entero más cercano         | `round(2.6)` | `3`       |
| `abs(x)`         | valor absoluto (sin el signo negativo) | `abs(-7)`    | `7`       |

```cpp
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    cout << sqrt(16) << endl;      // 4
    cout << pow(2, 3) << endl;     // 8
    cout << floor(2.7) << endl;    // 2
    cout << ceil(2.1) << endl;     // 3
    cout << round(2.6) << endl;    // 3
    return 0;
}
```

_Nota:_ para valores `int`, `abs` también puede necesitar `#include <cstdlib>`. Si el compilador no la reconoce, agrega esa línea.

### 9.2 El tipo del resultado

Las funciones de `cmath` devuelven `double`, aunque reciban enteros. Si guardas el resultado en un `int`, se pierde la parte decimal:

```cpp
double raiz = sqrt(10);    // 3.16228
int entera = sqrt(10);     // 3: se pierde la parte decimal
```

También recuerda la sección 2.3: si divides enteros antes de llamar a la función, la división ya perdió decimales. Por ejemplo, `sqrt(7 / 2)` calcula `sqrt(3)`, no `sqrt(3.5)`.

### 9.3 Una constante para π

Algunos compiladores no incluyen `M_PI` de forma estándar. Por eso, en esta guía defines tu propia constante:

```cpp
const double PI = 3.14159265358979;

double radio = 2.0;
double area = PI * radio * radio;
cout << area << endl;    // 12.5664
```

`const` indica que el valor no puede cambiar. Si intentas modificarlo, el compilador marcará un error.

### 9.4 Trampas comunes

- **Olvidar `#include <cmath>`:** el compilador dirá que `sqrt` no fue declarada.
- **Guardar el resultado en un `int`:** como viste en la sección 9.2, pierdes los decimales.
- **Dividir enteros dentro de la función:** `sqrt(7 / 2)` no es lo mismo que `sqrt(7.0 / 2)`.

### 9.5 Ejercicios

★ **Ejercicio 9.1.** Pide un número y muestra su raíz cuadrada.

★ **Ejercicio 9.2.** Pide una base y un exponente enteros y muestra la potencia con `pow`.

★★ **Ejercicio 9.3.** Pide el radio de un círculo y muestra su área (π × r²) y su perímetro (2 × π × r).

_Pista:_ usa la constante `PI` de la sección 9.3 y recuerda que el resultado debe ser `double`.

★★ **Ejercicio 9.4.** Pide un número decimal, por ejemplo `4.35`, y muestra su parte entera redondeada hacia abajo (`floor`) y hacia arriba (`ceil`).

★★★ **Ejercicio 9.5.** Pide las coordenadas de dos puntos, (x1, y1) y (x2, y2), y calcula la distancia entre ellos con la fórmula d = √((x2 − x1)² + (y2 − y1)²).

_Pista:_ usa `sqrt` y `pow` con valores `double`.

★★★ **Ejercicio 9.6. Caza de errores.** El siguiente código tiene dos problemas que hacen que los resultados no sean los esperados. Encuéntralos y explícalos.

```cpp
int n = 7;
cout << sqrt(n / 2) << endl;    // se espera aproximadamente 1.87

int raiz = sqrt(10);
cout << raiz << endl;
```
