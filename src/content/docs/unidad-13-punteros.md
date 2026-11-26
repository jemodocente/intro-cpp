---
title: "Unidad 13: Introducción a punteros"
description: "Direcciones de memoria, declaración y desreferenciación de punteros, nullptr, paso por referencia, aritmética con arreglos y operador flecha en structs."
sidebar:
    order: 15
---

> **Se apoya en:** Unidad 5 (Funciones), Unidad 6 (Vectores) y Unidad 12 (Estructuras). Los punteros explican cómo se guardan los datos en memoria, cómo modificar variables y `struct` desde una función, y por qué los arreglos se comportan distinto al pasarlos como parámetros. Si algo te resulta confuso, repasa esas unidades antes de continuar.

Un puntero es **una nota que dice en qué lugar de la memoria está guardado un dato**. En lugar de almacenar directamente un número o un texto, un puntero almacena la **dirección** de otra variable. En esta unidad aprenderás qué es una dirección de memoria, cómo declarar y usar punteros, cómo modificar variables y `struct` desde una función, y qué relación tienen los punteros con los arreglos.

### 13.1 La memoria es una fila de casillas con dirección

Cuando declaras una variable como `int x = 10;`, la computadora reserva un espacio en la memoria RAM para guardar ese `10`. Puedes imaginar la memoria como una fila larga de casillas numeradas: cada casilla tiene una **dirección única** (normalmente escrita en hexadecimal, con el prefijo `0x`, como `0x7ffee3a4b8ac`).

El **operador de dirección `&`** (ampersand) te dice en qué dirección de memoria vive una variable: `&x` significa *"la dirección de `x`"*.

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int y = 25;

    cout << "Valor de x: " << x << endl;
    cout << "Dirección de x: " << &x << endl;
    cout << "Valor de y: " << y << endl;
    cout << "Dirección de y: " << &y << endl;
    return 0;
}
```

**Salida (ejemplo — las direcciones exactas cambian en cada ejecución):**

```
Valor de x: 10
Dirección de x: 0x16b4f32ac
Valor de y: 25
Dirección de y: 0x16b4f32a8
```

No necesitas memorizar ni calcular esos números hexadecimales: el sistema operativo los asigna automáticamente cada vez que ejecutas el programa. Lo importante es que cada variable tiene **dos cosas**: su **valor** (`x`) y su **dirección** (`&x`).

### 13.2 Declarar un puntero y desreferenciarlo (`*`)

Un **puntero** es una variable diseñada específicamente para guardar una dirección de memoria. Para declararlo, escribe el tipo del dato al que apunta seguido de un asterisco `*`:

```cpp
int x = 10;
int* p = &x;   // p es un puntero a int; guarda la dirección de x
```

El tipo del puntero **debe coincidir** con el tipo de la variable a la que apunta: un `int*` apunta a un `int`, un `double*` apunta a un `double`, un `string*` apunta a un `string`.

Una vez que `p` guarda la dirección de `x`, puedes usar el **operador de desreferenciación `*`** delante de `p` (`*p`) para ir a esa dirección y **leer o modificar** el valor guardado allí:

<figure class="mem-diagram not-content">
<div class="struct-diagram-head"><code>int x = 10; int* p = &amp;x;</code><span>la memoria como casillas con dirección</span></div>
<div class="mem-frame">
<div class="mem-cells">
<div class="mem-cell is-empty"><div class="mem-addr">0x100</div><div class="mem-body"><span>—</span><b>···</b></div></div>
<div class="mem-cell is-target"><div class="mem-addr">0x104</div><div class="mem-body"><span>x · int</span><b>10</b></div></div>
<div class="mem-cell is-empty"><div class="mem-addr">0x108</div><div class="mem-body"><span>—</span><b>···</b></div></div>
<div class="mem-cell is-ptr"><div class="mem-addr">0x10C<em>puntero</em></div><div class="mem-body"><span>p · int*</span><b>0x104</b></div></div>
</div>
<svg class="mem-arrow-svg" viewBox="0 0 400 54" aria-hidden="true">
<circle cx="350" cy="5" r="3.5" fill="var(--sl-color-text-accent)" />
<path d="M 350 8 L 350 28 Q 350 38 340 38 L 160 38 Q 150 38 150 28 L 150 11" fill="none" stroke="var(--sl-color-text-accent)" stroke-width="2" stroke-linecap="round" />
<polygon points="150,4 144.5,13 155.5,13" fill="var(--sl-color-text-accent)" />
<rect x="206" y="27" width="88" height="22" rx="4" fill="var(--course-surface)" stroke="var(--sl-color-hairline)" stroke-width="1" />
<text x="250" y="42" text-anchor="middle" font-family="var(--sl-font-mono)" font-size="11" font-weight="600" fill="var(--sl-color-text-accent)">0x104</text>
</svg>
<div class="mem-link-mobile" aria-hidden="true"><code>p</code><span>guarda <code>0x104</code></span><span class="mem-arrow">→</span><span>apunta a</span><code>x</code><span>(<code>10</code>)</span></div>
</div>
<ol class="struct-path" aria-label="Cómo se lee *p">
<li><code>&amp;x</code><span>dirección de <code>x</code>: <code>0x104</code></span></li>
<li class="is-card"><code>p</code><span>guarda <code>0x104</code></span></li>
<li class="is-field"><code>*p</code><span>el <code>int</code> en <code>0x104</code>: vale <code>10</code></span></li>
</ol>
<figcaption>Un puntero no guarda el número <code>10</code>: guarda la dirección <code>0x104</code> donde vive <code>x</code>. El operador <code>*</code> sigue esa dirección hasta el dato. <em>(Diagrama simplificado: en sistemas de 64 bits un puntero ocupa 8 bytes, no 4.)</em></figcaption>
</figure>

Fíjate en la diferencia entre escribir `p` y `*p` en el siguiente programa:

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int* p = &x;

    cout << "x = " << x << endl;
    cout << "*p = " << *p << endl;   // lee el valor en la dirección guardada

    *p = 25;                         // modifica x a través del puntero

    cout << "Después de *p = 25:" << endl;
    cout << "x = " << x << endl;
    cout << "*p = " << *p << endl;
    return 0;
}
```

**Salida:**

```
x = 10
*p = 10
Después de *p = 25:
x = 25
*p = 25
```

Observa que al ejecutar `*p = 25;` también cambia `x`, porque `x` y `*p` se refieren al **mismo lugar en memoria**.

> **Cuidado con el símbolo `*`:** tiene dos significados distintos según dónde aparece:
> - En una **declaración** (`int* p;`), `*` indica que `p` es un **tipo puntero**.
> - En una **expresión** (`*p = 25;` o `cout << *p;`), `*` **desreferencia** el puntero para acceder al dato apuntado.

Además, un puntero puede cambiar de objetivo en cualquier momento: basta asignarle otra dirección (sin asterisco), por ejemplo `p = &y;`.

### 13.3 Puntero nulo (`nullptr`)

Si declaras un puntero sin inicializarlo (`int* p;`), contendrá una **dirección basura** cualquiera. Intentar leer o escribir en `*p` con una dirección basura puede dañar datos de tu programa o cerrarlo abruptamente.

Cuando un puntero todavía no apunta a ninguna variable válida, inicialízalo con **`nullptr`** (puntero nulo). Así puedes comprobar con un `if` si es seguro usarlo antes de desreferenciarlo:

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = nullptr;

    if (p == nullptr) {
        cout << "p todavía no apunta a ningún dato." << endl;
    }

    int numero = 42;
    p = &numero;

    if (p != nullptr) {
        cout << "Ahora p apunta al valor: " << *p << endl;
    }
    return 0;
}
```

**Salida:**

```
p todavía no apunta a ningún dato.
Ahora p apunta al valor: 42
```

**Regla de oro:** nunca desreferencies un puntero que pueda ser `nullptr`. Si una función devuelve o recibe un puntero que podría venir vacío, comprueba siempre `if (p != nullptr)` antes de escribir `*p`.

### 13.4 Paso por referencia con punteros

Recuerda el **Ejercicio 5.5** de la Unidad 5: intentamos escribir `void intercambiar(int a, int b)` y descubrimos que no funcionaba porque `a` y `b` eran **copias** de `x` y `y` (paso por valor).

Con punteros podemos resolverlo de verdad. En lugar de enviar copias de `x` y `y`, le enviamos a la función **sus direcciones** (`&x` y `&y`). La función recibe dos punteros (`int* a, int* b`) y modifica directamente las variables originales usando `*a` y `*b`:

```cpp
#include <iostream>
using namespace std;

void intercambiar(int* a, int* b) {
    int aux = *a;
    *a = *b;
    *b = aux;
}

int main() {
    int x = 4;
    int y = 9;

    cout << "Antes: x = " << x << ", y = " << y << endl;
    intercambiar(&x, &y);
    cout << "Después: x = " << x << ", y = " << y << endl;
    return 0;
}
```

**Salida:**

```
Antes: x = 4, y = 9
Después: x = 9, y = 4
```

Observa dos cosas clave:

1. **En la llamada** pasas las direcciones con `&`: `intercambiar(&x, &y);`.
2. **Dentro de la función** usas `*a` y `*b` para leer y modificar los valores originales en `main`.

Esta técnica también permite que una función "devuelva" **más de un resultado** a la vez: recibe punteros hacia las variables donde debe escribir cada resultado (lo practicarás en el Ejercicio 13.2).

> **Nota:** C++ también tiene una sintaxis alternativa llamada **referencias** (`void intercambiar(int& a, int& b)`), que logra el mismo efecto sin escribir `&` en la llamada ni `*` dentro de la función. En este curso trabajamos primero con punteros porque entender direcciones de memoria es indispensable para trabajar con arreglos, estructuras y temas posteriores como listas enlazadas.

### 13.5 Punteros y arreglos

En la Unidad 6 (sección 6.6) vimos algo curioso: cuando pasas un arreglo a una función, **la función modifica el arreglo original** en lugar de una copia. Ahora puedes entender exactamente por qué.

En C++, **el nombre de un arreglo representa la dirección de su primera casilla** (`v` equivale a `&v[0]`). Como todas las casillas de un arreglo están guardadas una al lado de la otra en memoria, basta conocer la dirección de la primera para llegar a todas las demás usando **aritmética de punteros**:

- `v` apunta a `v[0]`.
- `v + 1` apunta a `v[1]` (C++ avanza automáticamente el tamaño de un `int`, no un solo byte).
- En general, `v + i` es la dirección de `v[i]`, y **`*(v + i)` es exactamente lo mismo que `v[i]`**.

```cpp
#include <iostream>
using namespace std;

int main() {
    int v[4] = {10, 20, 30, 40};
    int* p = v;   // equivale a int* p = &v[0];

    cout << "Primero con corchetes: " << v[0] << endl;
    cout << "Primero con puntero:   " << *p << endl;

    cout << "Recorrido con *(p + i): ";
    for (int i = 0; i < 4; i++) {
        cout << *(p + i) << " ";
    }
    cout << endl;

    // También puedes avanzar el propio puntero con p++
    cout << "Recorrido avanzando p:  ";
    for (int i = 0; i < 4; i++) {
        cout << *p << " ";
        p++;
    }
    cout << endl;
    return 0;
}
```

**Salida:**

```
Primero con corchetes: 10
Primero con puntero:   10
Recorrido con *(p + i): 10 20 30 40 
Recorrido avanzando p:  10 20 30 40 
```

Por eso, cuando llamas a `duplicar(valores, 3)` en la Unidad 6, C++ no copia el arreglo entero: solo envía la dirección de `valores[0]`. De hecho, en el encabezado de una función, escribir `void duplicar(int v[], int n)` y `void duplicar(int* v, int n)` significa **exactamente lo mismo** para el compilador.

> **Importante:** puedes avanzar un puntero `p++`, pero **no** puedes hacer `v++` directamente sobre el nombre del arreglo: el nombre `v` siempre apunta al inicio del arreglo y no puede reasignarse.

### 13.6 Punteros a structs y el operador `->`

En la Unidad 12 (sección 12.7) vimos que pasar un `struct` suelto a una función crea una copia, por lo que `intentarSubir(ana)` no cambiaba la nota original. Ahora podemos pasar la **dirección del `struct`** (`&ana`) y modificarlo directamente.

Si `e` es un puntero a `Estudiante` (`Estudiante* e`), para acceder al campo `nota` podrías desreferenciar primero y luego usar el punto: `(*e).nota` (los paréntesis son obligatorios porque `.` tiene mayor prioridad que `*`). Como esa escritura resulta incómoda, C++ ofrece el **operador flecha (`->`)**:

`e->nota` es exactamente lo mismo que `(*e).nota`, y se lee *"el campo `nota` del `struct` al que apunta `e`"*.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int nota;
};

void subirNota(Estudiante* e, int puntos) {
    e->nota += puntos;   // equivale a (*e).nota += puntos;
}

int main() {
    Estudiante ana = {"Ana", 80};
    subirNota(&ana, 10);
    cout << ana.nombre << ": " << ana.nota << endl;
    return 0;
}
```

**Salida:**

```
Ana: 90
```

Recuerda la regla rápida para elegir entre `.` y `->`:

- Si tienes una **variable `struct`** (`ana`), usas punto: `ana.nota`.
- Si tienes un **puntero a `struct`** (`e`), usas flecha: `e->nota`.

### 13.7 Trampas comunes

| Síntoma | Causa probable | Cómo corregirlo |
| --- | --- | --- |
| El programa imprime valores raros o se cierra sin aviso al usar `*p`. | Usaste un puntero sin inicializar (`int* p;`), que contiene una dirección basura. | Inicialízalo siempre con la dirección de una variable (`int* p = &x;`) o con `nullptr`. |
| El programa se cierra abruptamente (*segmentation fault*) en `*p`. | Intentaste desreferenciar un puntero que vale `nullptr`. | Comprueba `if (p != nullptr)` antes de leer o escribir `*p`. |
| Error de compilación al escribir `int* p; *p = &x;` o al modificar `p = 25;`. | Confundiste `*` en la declaración (tipo puntero) con `*` en el uso (desreferenciación). | Para guardar una dirección usa `p = &x;` (sin `*`). Para cambiar el valor apuntado usa `*p = 25;` (con `*`). |
| Error de compilación: no se puede convertir `int` a `int*`. | Olvidaste `&` al llamar a una función que espera un puntero (`intercambiar(x, y)`). | Pasa la dirección de cada variable: `intercambiar(&x, &y)`. |
| Error de compilación en `e.nota` cuando `e` es `Estudiante*`. | Usaste el operador punto `.` sobre un puntero a `struct`. | Usa el operador flecha: `e->nota` (o `(*e).nota`). |
| Resultados basura o cierre inesperado al recorrer un arreglo con punteros. | Te saliste de los límites del arreglo con `*(p + n)` o avanzaste `p++` más veces que el tamaño `n`. | Mantén los desplazamientos entre `0` y `n - 1`, igual que con los índices de un arreglo. |

### 13.8 Ejercicios

★ **Ejercicio 13.1. Traza y predicción.** Sin ejecutar el programa todavía, predice qué imprimirá en pantalla siguiendo el valor de `a`, `b` y a qué variable apunta `p` en cada línea. Luego compílalo y comprueba tu predicción.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 5;
    int b = 12;
    int* p = &a;

    *p = 8;
    p = &b;
    *p += a;

    cout << "a = " << a << ", b = " << b << ", *p = " << *p << endl;
    return 0;
}
```

_Pista:_ recuerda que `p = &b;` cambia a dónde apunta `p`, pero no modifica el valor de `a`.

★★ **Ejercicio 13.2.** Escribe una función `void maxMin(int* v, int n, int* max, int* min)` que recorra un arreglo de `n` enteros y guarde el valor más grande en `*max` y el más pequeño en `*min`. En `main`, pruébala con el arreglo `{14, 3, 27, 9, 18}` y muestra ambos resultados.

_Pista:_ inicializa `*max = v[0];` y `*min = v[0];` antes del ciclo, y en `main` llama a `maxMin(datos, 5, &mayor, &menor);`.

★ **Ejercicio 13.3.** Escribe una función `void duplicar(int* v, int n)` que multiplique por 2 cada elemento del arreglo usando **aritmética de punteros** (`*(v + i)` o avanzando un puntero con `p++`), sin usar corchetes `[]` dentro de la función. Pruébala en `main` con `{4, 7, 2, 9}` e imprime el arreglo resultante.

_Pista:_ declara `int* p = v;` dentro de la función y en cada iteración haz `*p *= 2; p++;`.

★★ **Ejercicio 13.4.** Define `struct Fecha { int dia; int mes; int anio; };` y escribe tres funciones que trabajen con punteros a `Fecha`:

- `void leerFecha(Fecha* f)`: pide al usuario día, mes y año y los guarda en los campos de `f`.
- `void imprimirFecha(Fecha* f)`: muestra la fecha en formato `dia/mes/anio`.
- `bool esAnterior(Fecha* a, Fecha* b)`: devuelve `true` si la fecha apuntada por `a` ocurre antes que la de `b`.

En `main`, lee dos fechas, imprímelas e indica si la primera es anterior a la segunda.

_Pista:_ usa `f->dia`, `f->mes` y `f->anio` dentro de cada función, y pasa `&f1` y `&f2` desde `main`.

★★★ **Ejercicio 13.5.** Escribe una función `int* buscar(int* v, int n, int valor)` que busque la primera aparición de `valor` en el arreglo y devuelva un **puntero a esa casilla** (`&v[i]` o `v + i`), o `nullptr` si el valor no existe. En `main`, con el arreglo `{10, 25, 30, 45, 50}`:

1. Busca `30`. Si el puntero devuelto no es `nullptr`, cambia ese elemento a `99` a través del puntero e imprime el arreglo para comprobar que cambió.
2. Busca `12` y muestra un mensaje indicando que no se encontró.

_Pista:_ antes de escribir `*res = 99;`, comprueba siempre `if (res != nullptr)`.

★★★ **Ejercicio 13.6. Caza de errores.** El siguiente programa intenta subir en 5 puntos la nota de Ana, pero tiene **dos errores** (uno impide compilar y el otro provoca un fallo al ejecutar). Encuéntralos, explícalos y corrige el programa.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int nota;
};

void subirNota(Estudiante* e, int puntos) {
    e.nota += puntos;
}

int main() {
    Estudiante ana = {"Ana", 80};
    Estudiante* p = nullptr;
    subirNota(p, 5);
    cout << ana.nombre << ": " << ana.nota << endl;
    return 0;
}
```
