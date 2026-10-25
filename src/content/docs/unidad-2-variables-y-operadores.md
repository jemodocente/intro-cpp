---
title: "Unidad 2: Variables, tipos de datos y operadores"
description: "Variables, tipos de datos, operadores aritméticos, relacionales y lógicos, y ámbito."
sidebar:
    order: 3
---

Una variable es un espacio con nombre en la memoria que guarda un valor. Puedes imaginarla como una caja con etiqueta: la etiqueta es el nombre y lo que está dentro es el valor.

### 2.1 Declarar y asignar

```cpp
int edad;          // declaración: crea la caja llamada edad
edad = 20;         // asignación: guarda el valor 20 dentro
int peso = 65;     // declaración e inicialización en una sola línea
```

**Regla fundamental:** inicializa siempre tus variables antes de usarlas. Si no lo haces, la variable contiene basura, es decir, un valor que estaba antes en esa memoria:

```cpp
int contador;          // ¡peligro! no sabemos qué valor tiene
cout << contador;      // puede imprimir cualquier número
```

Lo correcto es escribir `int contador = 0;`.

### 2.2 Tipos de datos básicos

| Tipo     | Para qué sirve        | Ejemplo         |
| -------- | --------------------- | --------------- |
| `int`    | números enteros       | `42`, `-7`      |
| `double` | números con decimales | `3.14`          |
| `char`   | un solo carácter      | `'A'`           |
| `bool`   | verdadero o falso     | `true`, `false` |

Un `char` usa comillas simples (`'A'`). Un texto usa comillas dobles (`"Hola"`) y lo estudiaremos en la Unidad 8.

### 2.3 Operadores aritméticos

| Operador | Significado      | Ejemplo | Resultado |
| -------- | ---------------- | ------- | --------- |
| `+`      | suma             | `5 + 2` | `7`       |
| `-`      | resta            | `5 - 2` | `3`       |
| `*`      | multiplicación   | `5 * 2` | `10`      |
| `/`      | división         | `5 / 2` | `2`       |
| `%`      | residuo (módulo) | `5 % 2` | `1`       |

**Atención:** la división entre dos enteros descarta la parte decimal. El resultado de `5 / 2` es `2`, no `2.5`. Para obtener decimales, al menos uno de los operandos debe ser `double`:

```cpp
cout << 7 / 2 << endl;     // 3
cout << 7.0 / 2 << endl;   // 3.5
cout << 7 % 2 << endl;     // 1 (residuo)
```

### 2.4 Asignación compuesta e incremento

```cpp
int x = 10;
x += 5;    // equivale a x = x + 5;   ahora x vale 15
x -= 3;    // equivale a x = x - 3;   ahora x vale 12
x++;       // equivale a x = x + 1;   ahora x vale 13
```

### 2.5 Operadores relacionales y lógicos

- `==` compara si dos valores son iguales. `!=` compara si son distintos.
- `<`, `>`, `<=` y `>=` comparan tamaño: menor, mayor, menor o igual y mayor o igual.
- `&&` significa **y**: las dos condiciones deben cumplirse.
- `||` significa **o**: basta con que una condición se cumpla.
- `!` significa **no**: invierte el valor.

**Trampa frecuente:** `=` asigna un valor y `==` compara. Son cosas distintas. En C++, `true` se imprime como `1` y `false` como `0`.

```cpp
int a = 5;
cout << (a > 3) << endl;     // 1 (verdadero)
cout << (a == 5) << endl;    // 1 (verdadero)
cout << (a != 5) << endl;    // 0 (falso)
```

### 2.6 Ámbito: dónde vive una variable

Una variable existe solo dentro del bloque `{ }` donde se declaró.

```cpp
{
    int temporal = 99;
    cout << temporal << endl;   // correcto: aquí existe
}
cout << temporal << endl;       // ERROR: temporal ya no existe aquí
```

Esta idea será fundamental cuando estudies funciones en la Unidad 5.

### 2.7 Ejercicios

★ **Ejercicio 2.1.** Declara una variable `int` para tu edad, una `double` para tu estatura en metros y una `char` para la inicial de tu nombre. Imprímelas, cada una en una línea.

★ **Ejercicio 2.2.** Intercambia los valores de dos variables `int`. Si `a` vale 4 y `b` vale 9, al final `a` debe valer 9 y `b` debe valer 4. Usa una tercera variable auxiliar.

_Pista:_ sin la auxiliar, el valor de `a` se pierde al asignarle el de `b`.

★ **Ejercicio 2.3.** Pide tres calificaciones enteras al usuario y calcula su promedio, mostrando los decimales.

_Pista:_ si divides enteros entre `3`, se pierden los decimales. Revisa la sección 2.3.

★★ **Ejercicio 2.4. Predicción.** Antes de compilar, escribe en papel lo que imprimirá cada línea. Luego compruébalo:

```cpp
int a = 17, b = 5;
cout << a / b << endl;
cout << a % b << endl;
cout << a / 2.0 << endl;
```

★★ **Ejercicio 2.5.** Pide un número entero de cuatro cifras, por ejemplo `1234`, y muestra su último dígito. Usa `%`.

★★★ **Ejercicio 2.6. Caza de errores.** El siguiente código tiene dos problemas de fondo. Identifícalos y explica cada uno con tus palabras.

```cpp
int total;
total += 10;

int n = 7;
double mitad = n / 2;

cout << total << " " << mitad << endl;
```
