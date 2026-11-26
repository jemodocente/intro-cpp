---
title: "Unidad 12: Estructuras (struct)"
description: "Tipos de datos compuestos con struct: campos, operador punto, inicialización, structs anidados, arreglos de structs y funciones."
sidebar:
    order: 14
---

> **Se apoya en:** Unidad 2 (Variables y operadores), Unidad 5 (Funciones) y Unidad 6 (Vectores). Un `struct` agrupa variables de distintos tipos bajo un solo nombre, y se combina directamente con arreglos y funciones. Si algo te resulta confuso, repasa esas unidades antes de continuar.

Hasta ahora, un arreglo solo podía guardar valores **del mismo tipo**: todos `int`, todos `double` o todos `string`. En esta unidad aprenderás a crear tus propios tipos de datos compuestos con `struct` para agrupar información distinta que pertenece a una misma cosa.

### 12.1 Por qué necesitas `struct`

Recuerda el proyecto de la Unidad 10 (registro de calificaciones). Para guardar el nombre y la nota de 4 estudiantes tuvimos que declarar **dos arreglos paralelos**:

```cpp
string nombres[4];
int notas[4];
```

Eso funciona mientras solo guardas dos datos. Pero imagina que ahora necesitas agregar el código del estudiante, su carrera y su fecha de nacimiento. Terminarías con cinco arreglos separados donde la única conexión entre ellos es el índice `i`:

- Si intercambias dos estudiantes en `nombres[]` y olvidas hacer lo mismo en `notas[]`, los datos se mezclan y quedan incorrectos.
- Si quieres pasar un estudiante a una función, tendrías que pasar cinco parámetros sueltos en vez de uno solo.

La solución es un **`struct`** (estructura): **una ficha que agrupa datos distintos de una misma cosa**, como el nombre, el código y la nota de un estudiante, bajo una sola variable.

### 12.2 Definir un `struct`

Un `struct` define un **nuevo tipo de dato**. Dentro de las llaves se listan sus **campos** (también llamados **miembros**), cada uno con su tipo y nombre:

```cpp
struct Estudiante {
    string nombre;
    int codigo;
    int nota;
};
```

Fíjate en tres detalles clave:

1. **El punto y coma `;` al final es obligatorio** después de la llave de cierre `}`. Olvidarlo es uno de los errores de compilación más comunes.
2. **Convención de nombres:** los tipos `struct` suelen escribirse con **mayúscula inicial** (`Estudiante`, `Punto`, `Fecha`) para distinguirlos fácilmente de las variables (`e`, `p`, `f`).
3. **Dónde se define:** normalmente se escribe fuera de `main` (arriba, después de `using namespace std;`), para que tanto `main` como cualquier otra función del archivo puedan usar ese tipo.

Definir un `struct` es como diseñar el molde de una ficha: todavía no guarda ningún dato hasta que declaras una variable de ese tipo.

### 12.3 Declarar variables y acceder con `.`

Una vez definido `Estudiante`, lo usas igual que `int` o `string` para declarar variables. Para leer, modificar o imprimir un campo específico, usa el **operador punto (`.`)**: `variable.campo`.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int codigo;
    int nota;
};

int main() {
    Estudiante e;

    cout << "Nombre: ";
    cin >> e.nombre;
    cout << "Código: ";
    cin >> e.codigo;
    cout << "Nota: ";
    cin >> e.nota;

    // También puedes asignar o modificar un campo directamente
    e.nota += 5;   // bono de participación

    cout << e.nombre << " (código " << e.codigo
         << ") -> nota final: " << e.nota << endl;
    return 0;
}
```

**Entrada de ejemplo:** `Ana 104 85`

**Salida:**

```
Ana (código 104) -> nota final: 90
```

Cada campo se comporta como una variable común de su tipo: `e.nombre` es un `string`, mientras que `e.codigo` y `e.nota` son `int`.

### 12.4 Inicializar y copiar

Igual que con los arreglos, puedes dar valores iniciales a un `struct` usando llaves `{}` en el **mismo orden** en que se declararon sus campos. Además, puedes copiar un `struct` completo en otro con una simple asignación `=`:

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Persona {
    string nombre;
    int edad;
};

int main() {
    Persona p1 = {"Luis", 18};
    Persona p2 = p1;   // copia todos los campos de p1 en p2

    p2.edad = 19;      // cambiar p2 no afecta a p1

    cout << p1.nombre << ": " << p1.edad << endl;
    cout << p2.nombre << ": " << p2.edad << endl;

    // Para comparar dos structs, hay que hacerlo campo por campo
    if (p1.nombre == p2.nombre && p1.edad == p2.edad) {
        cout << "Son iguales" << endl;
    } else {
        cout << "Son distintos" << endl;
    }
    return 0;
}
```

**Salida:**

```
Luis: 18
Luis: 19
Son distintos
```

Hay dos operaciones que **no existen** automáticamente para un `struct`:

- **No puedes imprimirlo directo** con `cout << p1;`: C++ no sabe en qué formato quieres mostrar los campos. Debes imprimir cada campo con `.`.
- **No puedes compararlo directo** con `p1 == p2`: debes comparar campo por campo (o escribir una función que lo haga).

### 12.5 Structs anidados

Un campo de un `struct` puede ser **otro `struct`**. Esto sirve para organizar datos que tienen su propia estructura interna, como una `Fecha` dentro de un `Estudiante`.

El `struct` interior (`Fecha`) debe definirse **antes** del `struct` que lo contiene (`Estudiante`). Para llegar a un campo interno se encadena el operador punto: `e.nac.dia`.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Fecha {
    int dia;
    int mes;
    int anio;
};

struct Estudiante {
    string nombre;
    int nota;
    Fecha nac;
};

int main() {
    Estudiante e = {"Ana", 85, {14, 5, 2006}};

    cout << "Estudiante: " << e.nombre << endl;
    cout << "Nota: " << e.nota << endl;
    cout << "Nacimiento: " << e.nac.dia << "/" << e.nac.mes
         << "/" << e.nac.anio << endl;
    return 0;
}
```

**Salida:**

```
Estudiante: Ana
Nota: 85
Nacimiento: 14/5/2006
```

Observa cómo se leen los puntos de izquierda a derecha: en `e.nac.dia`, primero entras al campo `nac` de `e` (que es una `Fecha`), y luego al campo `dia` de esa fecha.

### 12.6 Arreglos de structs

Aquí es donde `struct` muestra su verdadero valor: en lugar de mantener varios arreglos paralelos, declaras **un solo arreglo de structs**. Cada casilla `grupo[i]` guarda una ficha completa, y para acceder a un campo escribes `grupo[i].campo`.

<figure class="struct-diagram not-content">
<div class="struct-diagram-head"><code>Estudiante grupo[4]</code><span>un solo arreglo, cuatro fichas</span></div>
<div class="struct-diagram-array">
<div class="struct-card"><div class="struct-card-index">grupo[0]</div><div class="struct-field"><span>nombre · string</span><b>"Ana"</b></div><div class="struct-field"><span>codigo · int</span><b>101</b></div><div class="struct-field"><span>nota · int</span><b>85</b></div></div>
<div class="struct-card is-highlight"><div class="struct-card-index">grupo[1]<em>nota más alta</em></div><div class="struct-field"><span>nombre · string</span><b>"Luis"</b></div><div class="struct-field"><span>codigo · int</span><b>102</b></div><div class="struct-field is-highlight"><span>nota · int</span><b>92</b></div></div>
<div class="struct-card"><div class="struct-card-index">grupo[2]</div><div class="struct-field"><span>nombre · string</span><b>"Marta"</b></div><div class="struct-field"><span>codigo · int</span><b>103</b></div><div class="struct-field"><span>nota · int</span><b>58</b></div></div>
<div class="struct-card"><div class="struct-card-index">grupo[3]</div><div class="struct-field"><span>nombre · string</span><b>"Pedro"</b></div><div class="struct-field"><span>codigo · int</span><b>104</b></div><div class="struct-field"><span>nota · int</span><b>74</b></div></div>
</div>
<ol class="struct-path" aria-label="Cómo se lee grupo[1].nota">
<li><code>grupo</code><span>el arreglo completo</span></li>
<li class="is-card"><code>grupo[1]</code><span>una ficha: la de Luis</span></li>
<li class="is-field"><code>grupo[1].nota</code><span>un <code>int</code> que vale 92</span></li>
</ol>
<figcaption>Primero eliges la casilla con <code>[i]</code> y después el campo con <code>.</code>: la expresión se lee de izquierda a derecha.</figcaption>
</figure>

Reescribamos el registro de calificaciones de la Unidad 10 (Ana 85, Luis 92, Marta 58, Pedro 74) con un arreglo de `Estudiante`:

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int codigo;
    int nota;
};

int main() {
    const int N = 4;
    Estudiante grupo[N] = {
        {"Ana", 101, 85},
        {"Luis", 102, 92},
        {"Marta", 103, 58},
        {"Pedro", 104, 74}
    };

    double suma = 0;
    int mejor = 0;   // índice del estudiante con la nota más alta

    for (int i = 0; i < N; i++) {
        suma += grupo[i].nota;
        if (grupo[i].nota > grupo[mejor].nota) {
            mejor = i;
        }
    }

    double promedio = suma / N;
    cout << "Promedio del grupo: " << promedio << endl;
    cout << "Mejor estudiante: " << grupo[mejor].nombre
         << " (código " << grupo[mejor].codigo
         << ") con nota " << grupo[mejor].nota << endl;
    return 0;
}
```

**Salida:**

```
Promedio del grupo: 77.25
Mejor estudiante: Luis (código 102) con nota 92
```

Compara esto con la Unidad 10: al guardar el índice `mejor`, tienes acceso inmediato a **toda la ficha** del ganador (`nombre`, `codigo` y `nota`) sin riesgo de desincronizar arreglos separados.

### 12.7 Structs y funciones

Puedes pasar un `struct` como parámetro, devolver un `struct` desde una función y pasar arreglos de `struct`. Ten presente esta diferencia clave: **un `struct` suelto viaja copiado** (los cambios dentro de la función no afectan al original), mientras que **un arreglo de structs no se copia** (la función modifica directamente las casillas originales).

#### Paso por valor (copia)

Igual que un `int` o un `double` (Unidad 5, sección 5.3), cuando pasas un `struct` a una función, C++ crea una **copia**. Si la función cambia un campo de esa copia, la variable original en `main` **no cambia**:

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int nota;
};

void intentarSubir(Estudiante e) {
    e.nota += 10;   // solo modifica la copia local
}

int main() {
    Estudiante ana = {"Ana", 80};
    intentarSubir(ana);
    cout << ana.nombre << ": " << ana.nota << endl;
    return 0;
}
```

**Salida:**

```
Ana: 80
```

#### Devolver un `struct`

Para que una función produzca un `struct` nuevo o actualizado, haz que lo **devuelva con `return`** y guarda el resultado en `main`. Por ejemplo, sumar dos tiempos normalizando segundos y minutos:

```cpp
#include <iostream>
using namespace std;

struct Tiempo {
    int horas;
    int minutos;
    int segundos;
};

Tiempo sumarTiempos(Tiempo a, Tiempo b) {
    Tiempo total;
    total.segundos = a.segundos + b.segundos;
    total.minutos = a.minutos + b.minutos + total.segundos / 60;
    total.segundos %= 60;
    total.horas = a.horas + b.horas + total.minutos / 60;
    total.minutos %= 60;
    return total;
}

int main() {
    Tiempo etapa1 = {1, 40, 50};
    Tiempo etapa2 = {0, 35, 25};
    Tiempo total = sumarTiempos(etapa1, etapa2);

    cout << "Total: " << total.horas << "h "
         << total.minutos << "m " << total.segundos << "s" << endl;
    return 0;
}
```

**Salida:**

```
Total: 2h 16m 15s
```

> **Nota:** En la [Unidad 13, sección 13.6](../unidad-13-punteros/#136-punteros-a-structs-y-el-operador--) verás cómo modificar el `struct` original directamente desde una función sin copiarlo.

#### Pasar arreglos de structs

Al igual que con los arreglos de `int` (Unidad 6, sección 6.6), cuando pasas un arreglo de `struct` a una función, esta trabaja sobre las casillas originales (y el tamaño viaja en otro parámetro `n`):

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int nota;
};

void darBono(Estudiante grupo[], int n, int puntos) {
    for (int i = 0; i < n; i++) {
        grupo[i].nota += puntos;
    }
}

double promedioGrupo(Estudiante grupo[], int n) {
    double suma = 0;
    for (int i = 0; i < n; i++) {
        suma += grupo[i].nota;
    }
    return suma / n;
}

int main() {
    Estudiante grupo[3] = {
        {"Ana", 80},
        {"Luis", 90},
        {"Marta", 70}
    };

    darBono(grupo, 3, 5);
    cout << "Nuevo promedio: " << promedioGrupo(grupo, 3) << endl;
    return 0;
}
```

**Salida:**

```
Nuevo promedio: 85
```

### 12.8 Trampas comunes

| Síntoma | Causa probable | Cómo corregirlo |
| --- | --- | --- |
| Error de compilación en la línea siguiente al `struct` (a veces señalando `int main()`). | Falta el punto y coma `;` después de la llave de cierre `}` del `struct`. | Agrega `;` al final de la definición: `};`. |
| Error de compilación en `cout << e;`. | C++ no sabe imprimir un `struct` completo automáticamente. | Imprime cada campo por separado: `cout << e.nombre << " " << e.nota;`. |
| Error de compilación en `if (e1 == e2)`. | No existe un operador `==` automático para comparar structs. | Compara campo por campo (`e1.dia == e2.dia && ...`) o escribe una función auxiliar. |
| La función modifica un campo del `struct`, pero en `main` conserva el valor viejo. | El `struct` se pasó por valor, así que la función editó una copia. | Haz que la función devuelva el `struct` actualizado con `return` y asígnalo en `main`: `e = actualizar(e);`. |
| Error de compilación en `grupo.nombre` cuando `grupo` es un arreglo. | Olvidaste el índice `[i]`; `grupo` es el arreglo completo, no una ficha individual. | Accede primero a la casilla y luego al campo: `grupo[i].nombre`. |

### 12.9 Ejercicios

★ **Ejercicio 12.1.** Define un `struct Punto` con dos campos `double x` y `double y`. Pide al usuario las coordenadas de dos puntos (`p1` y `p2`), calcula su punto medio `m` (`m.x = (p1.x + p2.x) / 2` y `m.y = (p1.y + p2.y) / 2`) y muéstralo en pantalla con formato `(x, y)`.

_Pista:_ declara tres variables de tipo `Punto`: `p1`, `p2` y `medio`.

★ **Ejercicio 12.2.** Define un `struct Producto` con `string nombre`, `double precio` y `int cantidad`. Escribe una función `double totalProducto(Producto p)` que devuelva el costo total (`p.precio * p.cantidad`). En `main`, crea al menos dos productos, muestra el total de cada uno y el total a pagar por ambos.

_Pista:_ `totalProducto` recibe un `Producto` por valor y devuelve un `double`.

★★ **Ejercicio 12.3.** Un ciclista corre varias etapas y registra el tiempo de cada una en un `struct Tiempo { int horas; int minutos; int segundos; };`. Dado un arreglo de 3 etapas —por ejemplo `{1, 45, 50}`, `{2, 20, 35}` y `{1, 10, 40}`—, calcula el **tiempo total** normalizado (los segundos y minutos finales deben quedar entre `0` y `59`) reutilizando una función `Tiempo sumarTiempos(Tiempo a, Tiempo b)`.

_Pista:_ inicializa `Tiempo total = {0, 0, 0};` y en un ciclo `for` actualiza `total = sumarTiempos(total, etapas[i]);`.

★★ **Ejercicio 12.4.** Define `struct Fecha { int dia; int mes; int anio; };` y `struct Persona { string nombre; Fecha nac; };`. Escribe dos funciones:
- `bool mismaFecha(Fecha a, Fecha b)`: devuelve `true` si ambas fechas tienen el mismo día, mes y año.
- `bool esAnterior(Fecha a, Fecha b)`: devuelve `true` si la fecha `a` ocurre antes que `b`.

En `main`, compara dos personas e indica si nacieron el mismo día o quién nació primero.

_Pista:_ en `esAnterior`, compara primero `anio`; si son iguales, compara `mes`; si también son iguales, compara `dia`.

★★★ **Ejercicio 12.5.** Define `struct Persona { string nombre; bool alergia; };`. A partir de un arreglo con 5 personas (algunas con `alergia = true` y otras con `false`), sepáralas en dos arreglos distintos (`conAlergia` y `sinAlergia`) usando dos contadores (`nCon` y `nSin`). Al final, muestra ambas listas.

_Pista:_ declara `Persona conAlergia[5];` y `Persona sinAlergia[5];` con `int nCon = 0, nSin = 0;`. Cuando `personas[i].alergia` sea verdadero, guarda `conAlergia[nCon] = personas[i];` y aumenta `nCon++`.

★★★ **Ejercicio 12.6. Caza de errores.** El siguiente programa intenta subir en 5 puntos la nota de un estudiante, pero tiene **dos errores** (uno impide compilar y el otro hace que el cambio no se guarde). Encuéntralos, explícalos y corrige el programa haciendo que la función devuelva el `struct` actualizado.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int nota;
}

void subirNota(Estudiante e, int puntos) {
    e.nota += puntos;
}

int main() {
    Estudiante est = {"Pedro", 74};
    subirNota(est, 5);
    cout << est.nombre << ": " << est.nota << endl;
    return 0;
}
```
