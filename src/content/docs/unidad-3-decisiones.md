---
title: "Unidad 3: Decisiones con if, else y switch"
description: "Decisiones con if, else if, else y switch, y errores frecuentes al escribir condiciones."
sidebar:
    order: 4
---

Un programa toma decisiones: si algo se cumple, hace una cosa; si no se cumple, hace otra. Estas instrucciones se llaman **estructuras de control de decisión**.

### 3.1 La instrucción if

```cpp
int edad = 17;

if (edad >= 18) {
    cout << "Eres mayor de edad." << endl;
}
```

**Salida:** nada. Con `edad` igual a 17, la condición es falsa y el bloque se salta.

La condición va entre paréntesis. Si es verdadera, se ejecuta el bloque; si es falsa, no se ejecuta. Para entender un `if`, pregúntate siempre: ¿qué valor tiene la variable en este momento?

### 3.2 if y else

```cpp
int edad = 17;

if (edad >= 18) {
    cout << "Eres mayor de edad." << endl;
} else {
    cout << "Eres menor de edad." << endl;
}
```

**Salida:** `Eres menor de edad.`

`else` significa **si no**. Siempre se ejecuta exactamente uno de los dos bloques.

### 3.3 Varias opciones: else if

```cpp
int nota = 73;

if (nota >= 90) {
    cout << "Excelente" << endl;
} else if (nota >= 70) {
    cout << "Aprobado" << endl;
} else {
    cout << "Reprobado" << endl;
}
```

**Salida:** `Aprobado`

C++ revisa las condiciones en orden y ejecuta solo el primer bloque que se cumple. Por eso el orden importa. Si escribieras primero `nota >= 70`, una nota de 95 también caería ahí y se imprimiría “Aprobado” en lugar de “Excelente”.

### 3.4 if dentro de otro if

```cpp
int edad = 20;
bool tieneCarnet = true;

if (edad >= 18) {
    if (tieneCarnet) {
        cout << "Puedes conducir." << endl;
    } else {
        cout << "Eres mayor, pero te falta el carnet." << endl;
    }
}
```

El `if` interior solo se revisa si el exterior se cumple. Esto mismo puede escribirse con `&&`: `if (edad >= 18 && tieneCarnet)`. Ambas formas son válidas; elige la que se lea mejor.

### 3.5 switch: comparar una variable con valores fijos

```cpp
int dia = 3;

switch (dia) {
    case 1:
        cout << "Lunes" << endl;
        break;
    case 2:
        cout << "Martes" << endl;
        break;
    case 3:
        cout << "Miércoles" << endl;
        break;
    default:
        cout << "Otro día" << endl;
}
```

**Salida:** `Miércoles`

- `break` termina el `switch`. Sin él, el programa sigue ejecutando los `case` siguientes. Olvidarlo es un error muy común.
- `default` se ejecuta cuando ningún `case` coincide.
- `switch` sirve para comparar con valores exactos (como números enteros o caracteres). Para rangos, como “entre 70 y 79”, usa `if`.

### 3.6 Trampas comunes

- **Punto y coma después del if:** en el siguiente código, el bloque siempre se ejecuta, porque el `;` ya cerró el `if`.

```cpp
if (x > 0);        // ¡el punto y coma termina el if aquí!
{
    cout << "siempre se imprime" << endl;
}
```

- **= en lugar de ==:** `if (x = 0)` asigna 0 a `x` y la condición resulta falsa. Para comparar, usa `==`.
- **Llaves faltantes:** si un `if` tiene varias líneas dentro, usa siempre llaves `{ }`. Sin ellas, solo la primera línea depende del `if`.

### 3.7 Ejercicios

★ **Ejercicio 3.1.** Pide un número entero y muestra “Positivo”, “Negativo” o “Cero”.

★ **Ejercicio 3.2.** Pide la edad de una persona y muestra si es niño (menor de 12), adolescente (de 12 a 17) o adulto (18 o más).

_Pista:_ usa `else if` y ordena bien las condiciones.

★★ **Ejercicio 3.3.** Pide dos números y muestra el mayor. Si son iguales, muestra “Son iguales”.

★★ **Ejercicio 3.4.** Pide un número del 1 al 7 y, con `switch`, muestra el nombre del día de la semana (1 es lunes y 7 es domingo). Si el número no está entre 1 y 7, muestra “Número inválido”.

_Pista:_ el caso para los valores no válidos puede ir en `default`.

★★★ **Ejercicio 3.5.** Pide una nota de 0 a 100 y muestra su letra: A (de 90 a 100), B (de 80 a 89), C (de 70 a 79), D (de 60 a 69) y F (menos de 60).

_Pista:_ revisa la sección 3.3 sobre el orden de las condiciones.

★★★ **Ejercicio 3.6. Caza de errores.** El siguiente programa debería mostrar “Aprobado” si la nota es 60 o más. Tiene dos errores. Encuéntralos, explica cada uno y corrígelos.

```cpp
int nota = 65;
if (nota = 60);
    cout << "Aprobado" << endl;
else
    cout << "Reprobado" << endl;
```
