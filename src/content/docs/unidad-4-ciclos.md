---
title: "Unidad 4: Ciclos o bucles"
description: "Ciclos for, while y do-while, contadores, acumuladores y ciclos anidados."
sidebar:
    order: 5
---

Un ciclo repite un bloque de código mientras se cumpla una condición. Sin ciclos, para imprimir cien números tendrías que escribir cien líneas.

### 4.1 El ciclo for

```cpp
for (int i = 1; i <= 5; i++) {
    cout << i << endl;
}
```

**Salida:** los números del 1 al 5, cada uno en una línea.

El `for` tiene tres partes, separadas por punto y coma:

| Parte          | En el ejemplo | Qué hace                                                       |
| -------------- | ------------- | -------------------------------------------------------------- |
| Inicialización | `int i = 1`   | Se ejecuta una sola vez, al empezar.                           |
| Condición      | `i <= 5`      | Se revisa antes de cada vuelta. Si es falsa, el ciclo termina. |
| Actualización  | `i++`         | Se ejecuta al final de cada vuelta.                            |

Para entender el ciclo, haz la traza: `i` vale 1 y se imprime 1; luego vale 2 y se imprime 2; así hasta que `i` vale 6, la condición es falsa y el ciclo termina.

### 4.2 El ciclo while

El `while` se usa cuando no sabes de antemano cuántas vueltas necesitas. Solo importa la condición.

```cpp
int numero = 1234;
int cifras = 0;

while (numero > 0) {
    numero = numero / 10;   // quita la última cifra
    cifras++;
}

cout << "Cifras: " << cifras << endl;
```

**Salida:** `Cifras: 4`

Haz la traza: 1234 pasa a 123, luego a 12, luego a 1 y por último a 0. Son cuatro vueltas. Fíjate en la idea de dividir el problema poco a poco: la volverás a ver en recursividad.

### 4.3 El ciclo do-while

El `do-while` revisa la condición **al final**, así que el bloque se ejecuta al menos una vez.

```cpp
int opcion;
do {
    cout << "Escribe un número mayor que 0: ";
    cin >> opcion;
} while (opcion <= 0);
```

Este patrón sirve para pedir datos hasta que sean válidos. Recuerda el punto y coma final después del `while`.

### 4.4 Contadores y acumuladores

- Un **contador** suma 1 en cada vuelta.
- Un **acumulador** suma un valor distinto en cada vuelta y guarda el total.

```cpp
int suma = 0;              // acumulador: debe empezar en 0
for (int i = 1; i <= 4; i++) {
    suma += i;             // equivale a suma = suma + i
}
cout << "Suma: " << suma << endl;   // 1 + 2 + 3 + 4 = 10
```

**Salida:** `Suma: 10`

Regla de oro: el acumulador se inicializa **antes** del ciclo. Este error es tan común que vale la pena verlo:

```cpp
for (int i = 1; i <= 4; i++) {
    int suma = 0;      // ¡mal! se reinicia en cada vuelta
    suma += i;
}
```

Aquí `suma` vuelve a 0 en cada vuelta, así que nunca acumula nada.

### 4.5 Ciclos anidados

Un ciclo puede estar dentro de otro. El interior termina por completo en cada vuelta del exterior.

```cpp
for (int fila = 1; fila <= 3; fila++) {
    for (int col = 1; col <= 4; col++) {
        cout << "*";
    }
    cout << endl;
}
```

**Salida:**

```
****
****
****
```

Esta idea será la base para trabajar con matrices en la Unidad 7.

### 4.6 Trampas comunes

- **Ciclo infinito:** en `while (x > 0) { cout << x; }`, la variable `x` nunca cambia y el programa no termina. Si ocurre, detenlo con Ctrl+C.
- **Punto y coma después del for:** `for (int i = 0; i < 5; i++);` hace que el ciclo repita un bloque vacío.
- **Un paso de más o de menos:** `i < 5` y `i <= 5` producen resultados distintos. Revisa siempre el primer y el último valor de tu ciclo.

### 4.7 Ejercicios

★ **Ejercicio 4.1.** Imprime los números del 1 al 10, uno por línea, con un `for`.

★ **Ejercicio 4.2.** Imprime los números pares del 2 al 20.

_Pista:_ el contador puede avanzar de 2 en 2.

★★ **Ejercicio 4.3.** Pide un número `n` y calcula la suma 1 + 2 + … + n.

_Pista:_ usa un acumulador, como en la sección 4.4.

★★ **Ejercicio 4.4.** Pide un número entero positivo y calcula su factorial (por ejemplo, 5! = 1 × 2 × 3 × 4 × 5 = 120).

_Pista:_ ¿con qué valor debe empezar el acumulador para multiplicar? Si empieza en 0, el resultado siempre será 0.

★★ **Ejercicio 4.5.** Pide un número entero positivo y calcula la suma de sus cifras. Por ejemplo, con 1234 el resultado es 1 + 2 + 3 + 4 = 10.

_Pista:_ en cada vuelta, `numero % 10` te da la última cifra.

★★★ **Ejercicio 4.6.** Usa un `do-while` para pedir un número entre 1 y 10 hasta que el usuario lo escriba correctamente. Al final, muestra “Número válido”.

★★★ **Ejercicio 4.7.** Muestra la tabla de multiplicar del 1 al 3 con ciclos anidados, con una línea por cada multiplicación: “1 x 1 = 1”, “1 x 2 = 2”, y así hasta “3 x 3 = 9”.

★★★ **Ejercicio 4.8. Caza de errores.** El siguiente código debería sumar del 1 al 5 y mostrar 15. Sin embargo, muestra otro valor. Encuentra los dos problemas.

```cpp
int suma;
for (int i = 1; i <= 5; i++) {
    suma = 0;
    suma += i;
}
cout << suma << endl;
```
