---
title: "Unidad 5: Funciones"
description: "Funciones con parámetros y valor de retorno, void, paso por valor, prototipos y ámbito."
sidebar:
    order: 6
---

Una función es un bloque de código con nombre que realiza una tarea. Las funciones permiten dividir un programa grande en piezas pequeñas, fáciles de entender, probar y reutilizar. La recursividad es una función que se llama a sí misma, por eso esta unidad es clave.

### 5.1 Anatomía de una función

```cpp
int sumar(int a, int b) {
    int resultado = a + b;
    return resultado;
}

int main() {
    int total = sumar(3, 4);
    cout << total << endl;   // 7
    return 0;
}
```

Cada parte tiene un papel:

- `int` antes del nombre indica el tipo del valor que la función devuelve.
- `sumar` es el nombre de la función.
- `(int a, int b)` son los **parámetros**: los datos que la función recibe.
- `return resultado;` devuelve el valor a quien llamó a la función.
- En `main`, la línea `sumar(3, 4)` es una **llamada**. Los valores 3 y 4 se copian en `a` y `b`.

### 5.2 Funciones que no devuelven valor: void

Si una función solo realiza una acción y no necesita devolver nada, se declara como `void`.

```cpp
void mostrarLinea(int n) {
    for (int i = 0; i < n; i++) {
        cout << "-";
    }
    cout << endl;
}
```

La llamada `mostrarLinea(10);` imprime diez guiones seguidos de un salto de línea.

### 5.3 Paso por valor: la función trabaja con una copia

Cuando pasas un `int` a una función, la función recibe una **copia** del valor. Cambiar la copia no cambia el original.

```cpp
void intentarCambiar(int x) {
    x = 100;   // cambia solo la copia local
    cout << "Dentro de la función: " << x << endl;
}

int main() {
    int numero = 5;
    intentarCambiar(numero);
    cout << "En main: " << numero << endl;
    return 0;
}
```

**Salida:**

```
Dentro de la función: 100
En main: 5
```

A esto se le llama **paso por valor**. Guarda esta idea: más adelante verás que los arreglos se comportan de otra manera.

### 5.4 Prototipos: avisar antes de usar

El compilador lee el programa de arriba hacia abajo. Si llamas a una función que aparece más abajo, anúnciala antes con un **prototipo**, que es la firma de la función terminada en punto y coma.

```cpp
int cuadrado(int n);   // prototipo: anuncia la función

int main() {
    cout << cuadrado(4) << endl;   // 16
    return 0;
}

int cuadrado(int n) {
    return n * n;
}
```

### 5.5 Ámbito de las funciones

Las variables declaradas dentro de una función existen solo dentro de ella. Una función no puede ver las variables de `main`. Para pasar información entre funciones, usa parámetros y `return`.

```cpp
int doble(int x) {
    int resultado = x * 2;   // solo existe dentro de doble
    return resultado;
}
```

Si escribes `resultado` dentro de `main`, el compilador marcará un error.

### 5.6 Trampas comunes

- **Olvidar el return:** si una función declarada como `int` no tiene `return`, devuelve un valor indefinido. El compilador suele advertirlo, así que léelo con atención.
- **Devolver un arreglo completo:** en C++ básico una función no puede devolver un arreglo con `return`. Lo que sí puede hacer es recibir un arreglo como parámetro y llenarlo. Lo verás en la Unidad 6.

### 5.7 Ejercicios

★ **Ejercicio 5.1.** Escribe `int maximo(int a, int b)`, una función que devuelva el mayor de dos números. Llámala desde `main` con dos valores que tú elijas.

★ **Ejercicio 5.2.** Escribe `void mostrarRectangulo(int ancho, int alto)`, que imprima un rectángulo de asteriscos. Llámala desde `main` con distintos tamaños.

_Pista:_ revisa la sección 4.5 sobre ciclos anidados.

★★ **Ejercicio 5.3.** Escribe `bool esPar(int n)`, que devuelva `true` si `n` es par y `false` si no. Pruébala con tres números desde `main`.

_Pista:_ el operador `%` te ayuda a saber si un número es par.

★★ **Ejercicio 5.4.** Escribe `int factorial(int n)`, que calcule el factorial de `n` con un ciclo. Llámala desde `main` con el valor 5 y muestra el resultado.

★★★ **Ejercicio 5.5. Predicción y análisis.** Escribe una función `void intercambiar(int a, int b)` que intente intercambiar dos valores. Llámala desde `main` con `x = 4` y `y = 9`. Después de la llamada, ¿cambiaron `x` y `y`? Explica por qué, usando la idea de paso por valor. Por ahora no intentes arreglarla: la solución real está en [Unidad 13, sección 13.4](../unidad-13-punteros/#134-paso-por-referencia-con-punteros).

★★★ **Ejercicio 5.6. Caza de errores.** El siguiente programa tiene dos problemas. Encuéntralos y explícalos.

```cpp
int calcularCuadrado(int n) {
    int resultado = n * n;
}

int main() {
    cout << calcularCuadrado(3) << endl;
    cout << resultado << endl;
    return 0;
}
```
