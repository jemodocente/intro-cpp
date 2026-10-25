---
title: "Unidad 1: Tu primer programa"
description: "Estructura de un programa, compilación, comentarios y entrada y salida con cin y cout."
sidebar:
    order: 2
---

Un programa es un texto que la computadora traduce a instrucciones. En esta unidad escribirás, compilarás y ejecutarás tu primer programa.

### 1.1 La estructura mínima

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hola, mundo" << endl;
    return 0;
}
```

**Salida:** `Hola, mundo`

Analicemos cada línea:

1. `#include <iostream>` trae la biblioteca de entrada y salida, que contiene `cin` y `cout`.
2. `using namespace std;` permite escribir `cout` en lugar de `std::cout`.
3. `int main()` es el punto de inicio. El programa siempre empieza a ejecutarse aquí.
4. Las llaves `{ }` marcan el bloque de `main`. Todo lo que está dentro le pertenece.
5. `cout << "Hola, mundo" << endl;` imprime el texto y pasa a la línea siguiente.
6. `return 0;` indica que el programa terminó correctamente.

**Regla de oro:** cada instrucción termina con punto y coma `;`. Olvidarlo es el error más común de quien empieza. Además, C++ distingue mayúsculas de minúsculas: `Cout` no es lo mismo que `cout`.

### 1.2 Compilar y ejecutar

Si trabajas desde la terminal, escribe:

```bash
g++ -std=c++17 -Wall programa.cpp -o programa
./programa
```

En Windows ejecuta `programa.exe`. Si usas un IDE, el botón de ejecutar (▶) hace ambos pasos a la vez.

La opción `-Wall` muestra advertencias. Léelas aunque el programa compile: muchas veces señalan un error antes de que ocurra.

### 1.3 Comentarios

Los comentarios son notas para ti. El compilador los ignora.

```cpp
// Esto es un comentario de una línea
/* Esto es un comentario
   de varias líneas */
```

Comenta lo que no sea obvio. Un buen comentario explica el porqué, no repite el código.

### 1.4 Entrada y salida

`cout` envía datos a la pantalla y `cin` recibe datos del teclado. Para recordarlo, observa hacia dónde apunta la flecha: el dato viaja en esa dirección.

```cpp
#include <iostream>
using namespace std;

int main() {
    int edad;

    cout << "¿Cuántos años tienes? ";
    cin >> edad;

    cout << "El próximo año tendrás " << edad + 1 << " años." << endl;
    return 0;
}
```

**Entrada de ejemplo:** `20`
**Salida:** `El próximo año tendrás 21 años.`

Si los acentos aparecen mal en Windows, guarda el archivo con codificación UTF-8.

### 1.5 Ejercicios

★ **Ejercicio 1.1.** Escribe un programa que imprima tu nombre en una línea y tu carrera en la siguiente.

★ **Ejercicio 1.2.** Pide al usuario dos números enteros y muestra su suma.

★ **Ejercicio 1.3.** Pide tu año de nacimiento y muestra cuántos años tendrás en 2026.

★★ **Ejercicio 1.4.** Imprime un cuadrado de asteriscos de 3 × 3 usando solamente `cout`, sin ciclos:

```
***
***
***
```

_Pista:_ necesitas tres líneas, y cada una tiene tres asteriscos.

★★ **Ejercicio 1.5. Caza de errores.** El siguiente programa no compila. Encuentra los dos errores de sintaxis, corrígelos y comprueba tu respuesta con el compilador.

```cpp
#include <iostream>
using namespace std

int main() {
    cout << "Hola" << endl
    return 0;
}
```

_Trampa común:_ olvidar `#include <iostream>` o escribir `Cout` con mayúscula produce errores que parecen misteriosos. Revisa primero esas dos cosas.
