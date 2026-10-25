---
title: "Unidad 10: Práctica integradora"
description: "Práctica integradora: registro de calificaciones desarrollado en etapas."
sidebar:
    order: 11
---

En esta práctica construirás un programa completo que usa casi todo lo que aprendiste. No lo escribirás de una sola vez: lo harás en etapas. Cada etapa agrega una idea nueva, y debes probarla antes de pasar a la siguiente. Esta forma de trabajar se llama **desarrollo incremental**, y la usarán los programadores profesionales.

### El proyecto: registro de calificaciones

El programa debe:

1. Pedir el nombre y la calificación de 4 estudiantes.
2. Guardar los nombres en un arreglo de `string` y las calificaciones en un arreglo de `int`.
3. Calcular el promedio del grupo.
4. Mostrar el nombre del estudiante con la nota más alta.
5. Mostrar la letra de cada estudiante, según la escala del ejercicio 3.5.
6. Contar cuántos estudiantes aprobaron (nota de 60 o más).

Para evitar el problema del salto de línea de la sección 8.2, los nombres serán de una sola palabra.

**Resultado esperado** con estos datos: Ana 85, Luis 92, Marta 58, Pedro 74.

- Promedio: 77.25
- Mejor nota: Luis, con 92
- Letras: Ana B, Luis A, Marta F, Pedro C
- Aprobados: 3 de 4

### Etapa 1: captura de datos

Aquí solo leemos los datos y los mostramos para comprobar que se guardaron bien.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const int N = 4;          // constante: el tamaño no cambiará
    string nombres[N];
    int notas[N];

    for (int i = 0; i < N; i++) {
        cout << "Nombre del estudiante " << i + 1 << ": ";
        cin >> nombres[i];
        cout << "Calificación (0 a 100): ";
        cin >> notas[i];
    }

    // Prueba: mostramos lo que se guardó
    for (int i = 0; i < N; i++) {
        cout << nombres[i] << " -> " << notas[i] << endl;
    }

    return 0;
}
```

_Punto de control:_ ingresa los cuatro datos y verifica que aparezcan en el mismo orden.

### Etapa 2: promedio y mejor nota

Agrega estas líneas después del ciclo de prueba de la etapa 1 y antes del `return`. Observa que `suma` es `double`: así la división por `N` conserva los decimales.

```cpp
double suma = 0;
int mejor = 0;             // índice del estudiante con la nota más alta

for (int i = 0; i < N; i++) {
    suma += notas[i];
    if (notas[i] > notas[mejor]) {
        mejor = i;
    }
}

double promedio = suma / N;
cout << "Promedio del grupo: " << promedio << endl;
cout << "Mejor nota: " << nombres[mejor] << " con " << notas[mejor] << endl;
```

_Punto de control:_ prueba con la mejor nota en el último estudiante. ¿Se muestra bien?

### Etapa 3: la letra de cada estudiante

Ahora creamos una función que recibe una nota y devuelve una letra. Se escribe antes de `main`, así que no necesita prototipo.

```cpp
char letra(int nota) {
    if (nota >= 90) {
        return 'A';
    } else if (nota >= 80) {
        return 'B';
    } else if (nota >= 70) {
        return 'C';
    } else if (nota >= 60) {
        return 'D';
    } else {
        return 'F';
    }
}
```

Dentro de `main`, agrega un ciclo que use la función:

```cpp
for (int i = 0; i < N; i++) {
    cout << nombres[i] << ": " << letra(notas[i]) << endl;
}
```

_Reflexiona:_ ¿por qué `letra` devuelve un `char` y no un `string`?

### Etapa 4: contar aprobados

```cpp
int aprobados = 0;
for (int i = 0; i < N; i++) {
    if (notas[i] >= 60) {
        aprobados++;
    }
}
cout << "Aprobados: " << aprobados << " de " << N << endl;
```

### Reto: reorganizar con funciones

★★★ Escribe dos funciones nuevas, fuera de `main`:

- `double promedio(int arr[], int n)`, que calcule el promedio de un arreglo.
- `int indiceMaximo(int arr[], int n)`, que devuelva la posición de la nota más alta.

Después, reemplaza en `main` el código de la etapa 2 por llamadas a estas funciones.

_Pista:_ la función de promedio se parece mucho al ejercicio 6.4. Para el índice máximo, empieza con `mejor = 0` y recorre el arreglo, como en la etapa 2.

### Lista de verificación antes de dar por terminado el programa

- [ ] Compila sin errores y sin advertencias con `-Wall`.
- [ ] Prueba con las notas límite: 0, 59, 60, 69, 70, 89, 90 y 100.
- [ ] Prueba con cuatro notas iguales. ¿Qué estudiante aparece como mejor nota?
- [ ] Ningún índice sale del rango de 0 a `N - 1`.
- [ ] Cada etapa tiene un comentario que explica qué hace.
