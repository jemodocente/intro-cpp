---
title: "Apéndice: soluciones de todos los ejercicios"
description: "Soluciones paso a paso de todos los ejercicios propuestos."
sidebar:
    order: 13
---

Intenta cada ejercicio antes de mirar su solución. Si tu programa produce el mismo resultado con otro código, también es correcto: en programación suele haber varias soluciones válidas. Los valores de ejemplo te sirven para comprobar tu respuesta.

## Unidad 1: Tu primer programa

**Ejercicio 1.1.**

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Juan Pérez" << endl;
    cout << "Ingeniería en Sistemas" << endl;
    return 0;
}
```

Reemplaza el texto por tu nombre y tu carrera.

**Ejercicio 1.2.** Con las entradas 4 y 9, la salida es `Suma: 13`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Primer número: ";
    cin >> a;
    cout << "Segundo número: ";
    cin >> b;
    cout << "Suma: " << a + b << endl;
    return 0;
}
```

**Ejercicio 1.3.** Si naciste en 2000, la salida será `En 2026 tendrás 26 años.`

```cpp
#include <iostream>
using namespace std;

int main() {
    int anioNacimiento;
    cout << "¿En qué año naciste? ";
    cin >> anioNacimiento;
    cout << "En 2026 tendrás " << 2026 - anioNacimiento << " años." << endl;
    return 0;
}
```

**Ejercicio 1.4.**

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "***" << endl;
    cout << "***" << endl;
    cout << "***" << endl;
    return 0;
}
```

**Ejercicio 1.5.** Faltaban dos puntos y coma: después de `using namespace std` y después de `endl`. Corregido:

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hola" << endl;
    return 0;
}
```

El compilador suele señalar la línea siguiente al error real. Si una línea parece correcta pero el error aparece en la siguiente, revisa la anterior.

## Unidad 2: Variables, tipos de datos y operadores

**Ejercicio 2.1.** Los valores son de muestra: cámbialos por los tuyos.

```cpp
#include <iostream>
using namespace std;

int main() {
    int edad = 20;
    double estatura = 1.75;
    char inicial = 'J';

    cout << edad << endl;
    cout << estatura << endl;
    cout << inicial << endl;
    return 0;
}
```

**Ejercicio 2.2.** Si `a` vale 4 y `b` vale 9, al final `a` vale 9 y `b` vale 4.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 4, b = 9;
    int aux;

    aux = a;   // guardamos el valor de a
    a = b;     // a recibe el valor de b
    b = aux;   // b recibe el valor guardado

    cout << "a = " << a << ", b = " << b << endl;   // a = 9, b = 4
    return 0;
}
```

**Ejercicio 2.3.** Con las calificaciones 7, 8 y 8, la salida es `Promedio: 7.66667`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int c1, c2, c3;
    cout << "Calificación 1: ";
    cin >> c1;
    cout << "Calificación 2: ";
    cin >> c2;
    cout << "Calificación 3: ";
    cin >> c3;

    double promedio = (c1 + c2 + c3) / 3.0;   // 3.0 conserva los decimales
    cout << "Promedio: " << promedio << endl;
    return 0;
}
```

**Ejercicio 2.4.** La predicción correcta es `3`, `2` y `8.5`:

```
3
2
8.5
```

La primera línea es 17 / 5, que da 3 porque es división entera. La segunda es el residuo, 2. La tercera usa `2.0`, así que la división conserva los decimales.

**Ejercicio 2.5.** Con 1234, la salida es `4`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int numero;
    cout << "Escribe un número de cuatro cifras: ";
    cin >> numero;
    cout << "Último dígito: " << numero % 10 << endl;
    return 0;
}
```

**Ejercicio 2.6.** Hay dos problemas:

1. `total` no está inicializada, así que `total += 10` suma sobre un valor indefinido. Corrección: `int total = 0;`.
2. `n / 2` divide enteros: 7 / 2 da 3 antes de convertirse en `double`. Corrección: `double mitad = n / 2.0;`, que da 3.5.

```cpp
#include <iostream>
using namespace std;

int main() {
    int total = 0;
    total += 10;

    int n = 7;
    double mitad = n / 2.0;

    cout << total << " " << mitad << endl;   // 10 3.5
    return 0;
}
```

## Unidad 3: Decisiones con if, else y switch

**Ejercicio 3.1.** Con -5, la salida es `Negativo`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Escribe un número: ";
    cin >> n;

    if (n > 0) {
        cout << "Positivo" << endl;
    } else if (n < 0) {
        cout << "Negativo" << endl;
    } else {
        cout << "Cero" << endl;
    }
    return 0;
}
```

**Ejercicio 3.2.** Con 15, la salida es `Adolescente`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int edad;
    cout << "Edad: ";
    cin >> edad;

    if (edad < 12) {
        cout << "Niño" << endl;
    } else if (edad <= 17) {
        cout << "Adolescente" << endl;
    } else {
        cout << "Adulto" << endl;
    }
    return 0;
}
```

**Ejercicio 3.3.** Con 8 y 12, la salida es `El mayor es 12`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Primer número: ";
    cin >> a;
    cout << "Segundo número: ";
    cin >> b;

    if (a > b) {
        cout << "El mayor es " << a << endl;
    } else if (b > a) {
        cout << "El mayor es " << b << endl;
    } else {
        cout << "Son iguales" << endl;
    }
    return 0;
}
```

**Ejercicio 3.4.** Con 3, la salida es `Miércoles`. Si escribes 9, la salida es `Número inválido`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int dia;
    cout << "Número del día (1 a 7): ";
    cin >> dia;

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
        case 4:
            cout << "Jueves" << endl;
            break;
        case 5:
            cout << "Viernes" << endl;
            break;
        case 6:
            cout << "Sábado" << endl;
            break;
        case 7:
            cout << "Domingo" << endl;
            break;
        default:
            cout << "Número inválido" << endl;
    }
    return 0;
}
```

**Ejercicio 3.5.** Con 73, la salida es `C`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int nota;
    cout << "Nota (0 a 100): ";
    cin >> nota;

    if (nota >= 90) {
        cout << "A" << endl;
    } else if (nota >= 80) {
        cout << "B" << endl;
    } else if (nota >= 70) {
        cout << "C" << endl;
    } else if (nota >= 60) {
        cout << "D" << endl;
    } else {
        cout << "F" << endl;
    }
    return 0;
}
```

**Ejercicio 3.6.** Hay dos errores: `=` se usó en lugar de `>=`, y el punto y coma después del `if` cierra la instrucción antes del `else`. Corregido:

```cpp
#include <iostream>
using namespace std;

int main() {
    int nota = 65;
    if (nota >= 60) {
        cout << "Aprobado" << endl;
    } else {
        cout << "Reprobado" << endl;
    }
    return 0;
}
```

## Unidad 4: Ciclos o bucles

**Ejercicio 4.1.** Imprime 1, 2, 3, … hasta 10, uno por línea.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        cout << i << endl;
    }
    return 0;
}
```

**Ejercicio 4.2.** Imprime 2, 4, 6, … hasta 20.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 2; i <= 20; i += 2) {
        cout << i << endl;
    }
    return 0;
}
```

**Ejercicio 4.3.** Con `n = 4`, la salida es `Suma: 10`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "n: ";
    cin >> n;

    int suma = 0;
    for (int i = 1; i <= n; i++) {
        suma += i;
    }
    cout << "Suma: " << suma << endl;
    return 0;
}
```

**Ejercicio 4.4.** Con 5, la salida es `Factorial: 120`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Número: ";
    cin >> n;

    int factorial = 1;    // empieza en 1, no en 0
    for (int i = 1; i <= n; i++) {
        factorial *= i;
    }

    cout << "Factorial: " << factorial << endl;
    return 0;
}
```

**Ejercicio 4.5.** Con 1234, la salida es `Suma de cifras: 10`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int numero;
    cout << "Número positivo: ";
    cin >> numero;

    int suma = 0;
    while (numero > 0) {
        suma += numero % 10;     // última cifra
        numero = numero / 10;    // quitamos la última cifra
    }
    cout << "Suma de cifras: " << suma << endl;
    return 0;
}
```

**Ejercicio 4.6.** El ciclo se repite hasta que el número esté entre 1 y 10.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    do {
        cout << "Escribe un número entre 1 y 10: ";
        cin >> n;
    } while (n < 1 || n > 10);

    cout << "Número válido" << endl;
    return 0;
}
```

**Ejercicio 4.7.** La tabla incluye las nueve multiplicaciones, desde `1 x 1 = 1` hasta `3 x 3 = 9`.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            cout << i << " x " << j << " = " << i * j << endl;
        }
    }
    return 0;
}
```

**Ejercicio 4.8.** Hay dos problemas:

1. `suma` no está inicializada.
2. `suma = 0;` dentro del ciclo reinicia el acumulador en cada vuelta. Al final solo queda el último valor, 5.

Corregido, con resultado 15:

```cpp
#include <iostream>
using namespace std;

int main() {
    int suma = 0;
    for (int i = 1; i <= 5; i++) {
        suma += i;
    }
    cout << suma << endl;   // 15
    return 0;
}
```

## Unidad 5: Funciones

**Ejercicio 5.1.** Con 7 y 12, la salida es `12`.

```cpp
#include <iostream>
using namespace std;

int maximo(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

int main() {
    cout << maximo(7, 12) << endl;   // 12
    return 0;
}
```

**Ejercicio 5.2.** Con ancho 4 y alto 2, se imprimen dos filas de cuatro asteriscos.

```cpp
#include <iostream>
using namespace std;

void mostrarRectangulo(int ancho, int alto) {
    for (int fila = 0; fila < alto; fila++) {
        for (int col = 0; col < ancho; col++) {
            cout << "*";
        }
        cout << endl;
    }
}

int main() {
    mostrarRectangulo(4, 2);
    return 0;
}
```

**Ejercicio 5.3.** `boolalpha` hace que `cout` escriba `true` o `false` en lugar de 1 o 0.

```cpp
#include <iostream>
using namespace std;

bool esPar(int n) {
    return n % 2 == 0;
}

int main() {
    cout << boolalpha;
    cout << esPar(4) << endl;   // true
    cout << esPar(7) << endl;   // false
    cout << esPar(0) << endl;   // true
    return 0;
}
```

**Ejercicio 5.4.** Con 5, la salida es `5! = 120`.

```cpp
#include <iostream>
using namespace std;

int factorial(int n) {
    int resultado = 1;
    for (int i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

int main() {
    cout << "5! = " << factorial(5) << endl;
    return 0;
}
```

**Ejercicio 5.5.** No cambian. La función recibe copias de `a` y `b`, y el intercambio ocurre solo en esas copias. Al terminar la función, las copias desaparecen, así que `x` sigue valiendo 4 y `y` sigue valiendo 9. Este es el paso por valor de la sección 5.3. Para lograr el intercambio real se necesitan punteros, que se estudiarán más adelante.

**Ejercicio 5.6.** Hay dos problemas:

1. `calcularCuadrado` está declarada como `int`, pero no tiene `return`. Corrección: agregar `return resultado;` al final.
2. `resultado` solo existe dentro de `calcularCuadrado`, así que `main` no puede verla. Corrección: borrar la línea `cout << resultado << endl;`.

```cpp
#include <iostream>
using namespace std;

int calcularCuadrado(int n) {
    int resultado = n * n;
    return resultado;
}

int main() {
    cout << calcularCuadrado(3) << endl;   // 9
    return 0;
}
```

## Unidad 6: Vectores (arreglos unidimensionales)

**Ejercicio 6.1.** La salida son los valores 10, 20, 30 y 40, uno por línea.

```cpp
#include <iostream>
using namespace std;

int main() {
    int valores[4] = {10, 20, 30, 40};
    for (int i = 0; i < 4; i++) {
        cout << valores[i] << endl;
    }
    return 0;
}
```

**Ejercicio 6.2.** Cuenta los números mayores que 10 de los cinco que escribe el usuario.

```cpp
#include <iostream>
using namespace std;

int main() {
    int datos[5];
    int mayores = 0;

    for (int i = 0; i < 5; i++) {
        cout << "Número " << i + 1 << ": ";
        cin >> datos[i];
    }

    for (int i = 0; i < 5; i++) {
        if (datos[i] > 10) {
            mayores++;
        }
    }

    cout << "Mayores que 10: " << mayores << endl;
    return 0;
}
```

**Ejercicio 6.3.** Con el arreglo `{3, 7, 1, 9, 4}`, la suma es 24 y el promedio es `4.8`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int datos[5] = {3, 7, 1, 9, 4};
    double suma = 0;

    for (int i = 0; i < 5; i++) {
        suma += datos[i];
    }

    double promedio = suma / 5;   // suma es double, así que hay decimales
    cout << "Promedio: " << promedio << endl;
    return 0;
}
```

**Ejercicio 6.4.** Con el arreglo `{2, 5, 8, 11, 14, 3}`, hay 3 pares: 2, 8 y 14.

```cpp
#include <iostream>
using namespace std;

int contarPares(int arr[], int n) {
    int pares = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] % 2 == 0) {
            pares++;
        }
    }
    return pares;
}

int main() {
    int numeros[6] = {2, 5, 8, 11, 14, 3};
    cout << "Pares: " << contarPares(numeros, 6) << endl;   // 3
    return 0;
}
```

**Ejercicio 6.5.** Con `{1, 2, 3, 4}`, el arreglo queda como `{4, 3, 2, 1}`. El ciclo solo necesita llegar a la mitad, porque cada intercambio mueve dos casillas a la vez.

```cpp
#include <iostream>
using namespace std;

void invertir(int arr[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int temp = arr[i];
        arr[i] = arr[n - 1 - i];
        arr[n - 1 - i] = temp;
    }
}

int main() {
    int datos[4] = {1, 2, 3, 4};
    invertir(datos, 4);
    for (int i = 0; i < 4; i++) {
        cout << datos[i] << " ";
    }
    cout << endl;   // 4 3 2 1
    return 0;
}
```

**Ejercicio 6.6.** Con el arreglo `{3, 7, 1, 9, 4}`, buscar 9 devuelve 3 y buscar 100 devuelve -1. Como `return` termina la función de inmediato, no hace falta `break`.

```cpp
#include <iostream>
using namespace std;

int buscar(int arr[], int n, int valor) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == valor) {
            return i;
        }
    }
    return -1;
}

int main() {
    int datos[5] = {3, 7, 1, 9, 4};
    cout << buscar(datos, 5, 9) << endl;     // 3
    cout << buscar(datos, 5, 100) << endl;   // -1
    return 0;
}
```

**Ejercicio 6.7.** Hay dos problemas:

1. `suma` no está inicializada. Corrección: `int suma = 0;`.
2. `i <= 4` visita los índices 0 a 4, pero el arreglo solo tiene 0 a 3. Corrección: `i < 4`.

Con las correcciones, la salida es `Suma: 50`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int numeros[4] = {5, 10, 15, 20};
    int suma = 0;

    for (int i = 0; i < 4; i++) {
        suma += numeros[i];
    }

    cout << "Suma: " << suma << endl;
    return 0;
}
```

## Unidad 7: Matrices (arreglos bidimensionales)

**Ejercicio 7.1.** Con los valores de muestra, la salida son dos filas: `5 8` y `2 9`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int m[2][2] = {{5, 8}, {2, 9}};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            cout << m[i][j] << " ";
        }
        cout << endl;
    }
    return 0;
}
```

**Ejercicio 7.2.** La diagonal principal de la matriz 1 a 9 es `1 5 9`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    for (int i = 0; i < 3; i++) {
        cout << m[i][i] << " ";   // fila y columna tienen el mismo índice
    }
    cout << endl;
    return 0;
}
```

**Ejercicio 7.3.** La salida es `Columna 0: 5`, `Columna 1: 7` y `Columna 2: 9`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int j = 0; j < 3; j++) {
        int sumaColumna = 0;
        for (int i = 0; i < 2; i++) {
            sumaColumna += m[i][j];
        }
        cout << "Columna " << j << ": " << sumaColumna << endl;
    }
    return 0;
}
```

**Ejercicio 7.4.** Con la matriz de muestra, hay 4 valores mayores que 5: 7, 9, 6 y 8.

```cpp
#include <iostream>
using namespace std;

int main() {
    int m[3][3] = {{2, 7, 5}, {9, 1, 6}, {4, 8, 3}};
    int cuenta = 0;

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (m[i][j] > 5) {
                cuenta++;
            }
        }
    }
    cout << "Mayores que 5: " << cuenta << endl;
    return 0;
}
```

**Ejercicio 7.5.** Con `{{1, 2, 3}, {4, 5, 6}}`, la suma de todos los valores es `21`.

```cpp
#include <iostream>
using namespace std;

int sumaMatriz(int m[][3], int filas) {
    int suma = 0;
    for (int i = 0; i < filas; i++) {
        for (int j = 0; j < 3; j++) {
            suma += m[i][j];
        }
    }
    return suma;
}

int main() {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    cout << "Suma: " << sumaMatriz(m, 2) << endl;   // 21
    return 0;
}
```

**Ejercicio 7.6.** Con la matriz 1 a 9, la transpuesta tiene como filas las columnas originales: `1 4 7`, `2 5 8` y `3 6 9`.

```cpp
#include <iostream>
using namespace std;

void imprimirTranspuesta(int m[][3]) {
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            cout << m[j][i] << " ";
        }
        cout << endl;
    }
}

int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    imprimirTranspuesta(m);
    return 0;
}
```

**Ejercicio 7.7.** Hay dos problemas:

1. `i <= 3` visita la fila 3, pero las filas válidas son 0, 1 y 2. Corrección: `i < 3`.
2. `j < 3` ignora la columna 3. Corrección: `j < 4`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int m[3][4];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            m[i][j] = i + j;
        }
    }
    return 0;
}
```

## Unidad 8: La biblioteca string

**Ejercicio 8.1.** Con `Ana Lopez`, la salida es `9`. En `length()` cada letra con tilde cuenta como dos caracteres, así que un nombre como `José` puede dar un número mayor al que esperas.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string nombreCompleto;
    cout << "Escribe tu nombre completo: ";
    getline(cin, nombreCompleto);
    cout << "Caracteres: " << nombreCompleto.length() << endl;
    return 0;
}
```

**Ejercicio 8.2.** Con `Hola` y `Mundo`, la salida es `Hola Mundo`.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string p1, p2;
    cout << "Primera palabra: ";
    cin >> p1;
    cout << "Segunda palabra: ";
    cin >> p2;

    string resultado = p1 + " " + p2;
    cout << resultado << endl;
    return 0;
}
```

**Ejercicio 8.3.** Si ambas contraseñas son iguales, la salida es `Coinciden`; si no, es `No coinciden`.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string clave, confirmacion;
    cout << "Contraseña: ";
    cin >> clave;
    cout << "Confirma la contraseña: ";
    cin >> confirmacion;

    if (clave == confirmacion) {
        cout << "Coinciden" << endl;
    } else {
        cout << "No coinciden" << endl;
    }
    return 0;
}
```

**Ejercicio 8.4.** Con `programacion`, la salida es `Vocales: 5`. Este código no cuenta las vocales con tilde; es una mejora posible para después.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string palabra;
    int vocales = 0;
    cout << "Escribe una palabra: ";
    cin >> palabra;

    for (int i = 0; i < palabra.length(); i++) {
        char c = palabra[i];
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            vocales++;
        }
    }
    cout << "Vocales: " << vocales << endl;
    return 0;
}
```

**Ejercicio 8.5.** Con `hola como estas`, la salida es `Espacios: 2`.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string frase;
    int espacios = 0;
    cout << "Escribe una frase: ";
    getline(cin, frase);

    for (int i = 0; i < frase.length(); i++) {
        if (frase[i] == ' ') {
            espacios++;
        }
    }
    cout << "Espacios: " << espacios << endl;
    return 0;
}
```

**Ejercicio 8.6.** Con `ana` la salida es `Es palíndromo`; con `reconocer` también; con `hola` es `No es palíndromo`. El ciclo llega solo a la mitad, porque cada comparación revisa dos letras a la vez.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string palabra;
    cout << "Escribe una palabra: ";
    cin >> palabra;

    bool esPalindromo = true;
    int n = palabra.length();

    for (int i = 0; i < n / 2; i++) {
        if (palabra[i] != palabra[n - 1 - i]) {
            esPalindromo = false;
        }
    }

    if (esPalindromo) {
        cout << "Es palíndromo" << endl;
    } else {
        cout << "No es palíndromo" << endl;
    }
    return 0;
}
```

**Ejercicio 8.7.** Con `hola`, la salida es `aloh`. Como un `string` sí puede devolverse con `return`, esta función es posible, a diferencia de un arreglo.

```cpp
#include <iostream>
#include <string>
using namespace std;

string invertir(string s) {
    string resultado = "";
    for (int i = s.length() - 1; i >= 0; i--) {
        resultado += s[i];
    }
    return resultado;
}

int main() {
    cout << invertir("hola") << endl;   // aloh
    return 0;
}
```

**Ejercicio 8.8.** Hay dos problemas:

1. `frase[10]` está fuera de rango. “Hola mundo” tiene 10 caracteres, así que sus índices van de 0 a 9. Corrección: `frase[9]`, que es `o`.
2. Después de `cin >> nombre`, el salto de línea queda en el teclado. Entonces `getline` lee una línea vacía y sobrescribe `nombre`. Corrección: leer cada dato con `cin >>` en su propia variable.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string frase = "Hola mundo";
    cout << frase[9] << endl;      // o

    string nombre, apellido;
    cout << "Escribe tu nombre: ";
    cin >> nombre;
    cout << "Escribe tu apellido: ";
    cin >> apellido;
    return 0;
}
```

## Unidad 9: La biblioteca cmath

**Ejercicio 9.1.** Con 25, la salida es `5`. Usa números positivos: la raíz de un número negativo no es un número real.

```cpp
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    double n;
    cout << "Número: ";
    cin >> n;
    cout << "Raíz cuadrada: " << sqrt(n) << endl;
    return 0;
}
```

**Ejercicio 9.2.** Con base 2 y exponente 3, la salida es `2^3 = 8`. Si el resultado es muy grande, `cout` puede mostrarlo en notación científica (por ejemplo, `1.04858e+06` para 2^20). Ese comportamiento es normal.

```cpp
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    int base, exponente;
    cout << "Base: ";
    cin >> base;
    cout << "Exponente: ";
    cin >> exponente;
    cout << base << "^" << exponente << " = " << pow(base, exponente) << endl;
    return 0;
}
```

**Ejercicio 9.3.** Con radio 3, el área es `28.2743` y el perímetro es `18.8496`.

```cpp
#include <iostream>
using namespace std;

const double PI = 3.14159265358979;

int main() {
    double radio;
    cout << "Radio: ";
    cin >> radio;

    double area = PI * radio * radio;
    double perimetro = 2 * PI * radio;

    cout << "Área: " << area << endl;
    cout << "Perímetro: " << perimetro << endl;
    return 0;
}
```

**Ejercicio 9.4.** Con 4.35, la salida es `4` (floor) y `5` (ceil).

```cpp
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    double numero;
    cout << "Número decimal: ";
    cin >> numero;
    cout << "Hacia abajo (floor): " << floor(numero) << endl;
    cout << "Hacia arriba (ceil): " << ceil(numero) << endl;
    return 0;
}
```

**Ejercicio 9.5.** Con los puntos (0, 0) y (3, 4), la distancia es `5`.

```cpp
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    double x1, y1, x2, y2;
    cout << "x1: ";
    cin >> x1;
    cout << "y1: ";
    cin >> y1;
    cout << "x2: ";
    cin >> x2;
    cout << "y2: ";
    cin >> y2;

    double dx = x2 - x1;
    double dy = y2 - y1;
    double distancia = sqrt(pow(dx, 2) + pow(dy, 2));

    cout << "Distancia: " << distancia << endl;
    return 0;
}
```

**Ejercicio 9.6.** Hay dos problemas:

1. `n / 2` divide enteros: 7 / 2 da 3, y `sqrt(3)` es 1.73, no 1.87. Corrección: `sqrt(n / 2.0)`, que calcula `sqrt(3.5)`, es decir, 1.87.
2. `int raiz = sqrt(10);` guarda 3 y pierde la parte decimal. Corrección: `double raiz = sqrt(10);`.

```cpp
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    int n = 7;
    cout << sqrt(n / 2.0) << endl;   // 1.87083

    double raiz = sqrt(10);
    cout << raiz << endl;            // 3.16228
    return 0;
}
```

## Unidad 10: Práctica integradora

**Solución del proyecto completo.** Con los datos de ejemplo (Ana 85, Luis 92, Marta 58 y Pedro 74), la salida es: promedio 77.25, mejor nota Luis con 92, letras B, A, F y C, y 3 aprobados de 4.

```cpp
#include <iostream>
#include <string>
using namespace std;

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

int main() {
    const int N = 4;
    string nombres[N];
    int notas[N];

    for (int i = 0; i < N; i++) {
        cout << "Nombre del estudiante " << i + 1 << ": ";
        cin >> nombres[i];
        cout << "Calificación (0 a 100): ";
        cin >> notas[i];
    }

    double suma = 0;
    int mejor = 0;
    for (int i = 0; i < N; i++) {
        suma += notas[i];
        if (notas[i] > notas[mejor]) {
            mejor = i;
        }
    }
    double promedio = suma / N;

    cout << "Promedio del grupo: " << promedio << endl;
    cout << "Mejor nota: " << nombres[mejor] << " con " << notas[mejor] << endl;

    for (int i = 0; i < N; i++) {
        cout << nombres[i] << ": " << letra(notas[i]) << endl;
    }

    int aprobados = 0;
    for (int i = 0; i < N; i++) {
        if (notas[i] >= 60) {
            aprobados++;
        }
    }
    cout << "Aprobados: " << aprobados << " de " << N << endl;
    return 0;
}
```

**Solución del reto.** Las dos funciones nuevas van antes de `main`. La variable del promedio se llama `media`, porque el nombre `promedio` ya pertenece a la función.

```cpp
double promedio(int arr[], int n) {
    double suma = 0;
    for (int i = 0; i < n; i++) {
        suma += arr[i];
    }
    return suma / n;
}

int indiceMaximo(int arr[], int n) {
    int mejor = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] > arr[mejor]) {
            mejor = i;
        }
    }
    return mejor;
}
```

En `main`, reemplaza el bloque de cálculo del promedio y del mejor estudiante por estas líneas. El resto del programa queda igual:

```cpp
double media = promedio(notas, N);
int mejor = indiceMaximo(notas, N);

cout << "Promedio del grupo: " << media << endl;
cout << "Mejor nota: " << nombres[mejor] << " con " << notas[mejor] << endl;
```

## Unidad 11: Recursividad

**Ejercicio 11.1.** Con `n = 5`, la salida es `15` (`1 + 2 + 3 + 4 + 5`).

```cpp
#include <iostream>
using namespace std;

int sumaHasta(int n) {
    if (n <= 1) {
        return n;
    }
    return n + sumaHasta(n - 1);
}

int main() {
    cout << "Suma hasta 5: " << sumaHasta(5) << endl;   // 15
    return 0;
}
```

**Ejercicio 11.2.** Con `2^5` la salida es `32`; con `3^0` es `1`.

```cpp
#include <iostream>
using namespace std;

int potencia(int x, int y) {
    if (y == 0) {
        return 1;
    }
    return x * potencia(x, y - 1);
}

int main() {
    cout << "2^5 = " << potencia(2, 5) << endl;   // 32
    cout << "3^0 = " << potencia(3, 0) << endl;   // 1
    return 0;
}
```

**Ejercicio 11.3.** De `3` a `7`, la salida ascendente es `3 4 5 6 7` y la descendente es `7 6 5 4 3`. Observa que la única diferencia es si `cout` va antes o después de la llamada recursiva.

```cpp
#include <iostream>
using namespace std;

void escribeNumeros(int ini, int fin) {
    if (ini > fin) {
        return;
    }
    cout << ini << " ";
    escribeNumeros(ini + 1, fin);
}

void escribeNumerosDesc(int ini, int fin) {
    if (ini > fin) {
        return;
    }
    escribeNumerosDesc(ini + 1, fin);
    cout << ini << " ";
}

int main() {
    escribeNumeros(3, 7);
    cout << endl;
    escribeNumerosDesc(3, 7);
    cout << endl;
    return 0;
}
```

**Ejercicio 11.4.** Para `(48, 18)` ambas funciones devuelven `6`; para `(35, 14)` ambas devuelven `7`.

```cpp
#include <iostream>
using namespace std;

int mcdRec(int a, int b) {
    if (b == 0) {
        return a;
    }
    return mcdRec(b, a % b);
}

int mcdIter(int a, int b) {
    while (b != 0) {
        int resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}

int main() {
    cout << "MCD(48, 18) rec: " << mcdRec(48, 18) << endl;
    cout << "MCD(48, 18) iter: " << mcdIter(48, 18) << endl;
    cout << "MCD(35, 14) rec: " << mcdRec(35, 14) << endl;
    cout << "MCD(35, 14) iter: " << mcdIter(35, 14) << endl;
    return 0;
}
```

**Ejercicio 11.5.** Con `"ana"` y `"reconocer"` la salida es `true`; con `"hola"` es `false`.

```cpp
#include <iostream>
#include <string>
using namespace std;

bool esPalindromo(string s, int ini, int fin) {
    if (ini >= fin) {
        return true;
    }
    if (s[ini] != s[fin]) {
        return false;
    }
    return esPalindromo(s, ini + 1, fin - 1);
}

int main() {
    string palabras[3] = {"ana", "reconocer", "hola"};
    cout << boolalpha;
    for (int i = 0; i < 3; i++) {
        string p = palabras[i];
        cout << p << ": " << esPalindromo(p, 0, p.length() - 1) << endl;
    }
    return 0;
}
```

**Ejercicio 11.6.** Hay dos errores:

1. Falta `return` en la línea del caso recursivo: la expresión se calcula pero no se devuelve. Corrección: agregar `return` al principio de la línea.
2. La llamada recursiva pasa `n` en vez de `n - 1`, por lo que `n` nunca cambia, jamás llega al caso base `n == 0` y provoca un desbordamiento de pila. Corrección: llamar a `sumaArreglo(arr, n - 1)`.

Programa corregido (con `{4, 2, 7}`, la salida es `13`):

```cpp
#include <iostream>
using namespace std;

int sumaArreglo(int arr[], int n) {
    if (n == 0) {
        return 0;
    }
    return arr[n - 1] + sumaArreglo(arr, n - 1);
}

int main() {
    int datos[3] = {4, 2, 7};
    cout << "Suma: " << sumaArreglo(datos, 3) << endl;   // 13
    return 0;
}
```

Tabla de traza de `sumaArreglo(datos, 3)` con `datos = {4, 2, 7}`:

| Paso | Fase | Llamada activa | `n` | Acción o expresión pendiente | Valor devuelto |
| --- | --- | --- | --- | --- | --- |
| 1 | Apilar | `sumaArreglo(datos, 3)` | `3` | espera `datos[2] + sumaArreglo(datos, 2)` (`7 + ...`) | pendiente |
| 2 | Apilar | `sumaArreglo(datos, 2)` | `2` | espera `datos[1] + sumaArreglo(datos, 1)` (`2 + ...`) | pendiente |
| 3 | Apilar | `sumaArreglo(datos, 1)` | `1` | espera `datos[0] + sumaArreglo(datos, 0)` (`4 + ...`) | pendiente |
| 4 | Caso base | `sumaArreglo(datos, 0)` | `0` | `n == 0` es verdadero | `0` |
| 5 | Desapilar | `sumaArreglo(datos, 1)` | `1` | calcula `4 + 0` | `4` |
| 6 | Desapilar | `sumaArreglo(datos, 2)` | `2` | calcula `2 + 4` | `6` |
| 7 | Desapilar | `sumaArreglo(datos, 3)` | `3` | calcula `7 + 6` | `13` |


## Unidad 12: Estructuras (struct)

**Ejercicio 12.1.** Con los puntos `(2, 4)` y `(6, 10)`, la salida es `Punto medio: (4, 7)`.

```cpp
#include <iostream>
using namespace std;

struct Punto {
    double x;
    double y;
};

int main() {
    Punto p1, p2, medio;

    cout << "Punto 1 (x y): ";
    cin >> p1.x >> p1.y;
    cout << "Punto 2 (x y): ";
    cin >> p2.x >> p2.y;

    medio.x = (p1.x + p2.x) / 2;
    medio.y = (p1.y + p2.y) / 2;

    cout << "Punto medio: (" << medio.x << ", " << medio.y << ")" << endl;
    return 0;
}
```

**Ejercicio 12.2.** Con 3 cuadernos a `2.5` y 4 lápices a `0.75`, los totales individuales son `7.5` y `3`, y el total general es `10.5`.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Producto {
    string nombre;
    double precio;
    int cantidad;
};

double totalProducto(Producto p) {
    return p.precio * p.cantidad;
}

int main() {
    Producto p1 = {"Cuaderno", 2.5, 3};
    Producto p2 = {"Lápiz", 0.75, 4};

    double t1 = totalProducto(p1);
    double t2 = totalProducto(p2);

    cout << p1.nombre << ": " << t1 << endl;
    cout << p2.nombre << ": " << t2 << endl;
    cout << "Total a pagar: " << t1 + t2 << endl;
    return 0;
}
```

**Ejercicio 12.3.** Con las tres etapas `{1, 45, 50}`, `{2, 20, 35}` y `{1, 10, 40}`, la suma normalizada es `5h 17m 5s`.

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
    Tiempo etapas[3] = {
        {1, 45, 50},
        {2, 20, 35},
        {1, 10, 40}
    };

    Tiempo total = {0, 0, 0};
    for (int i = 0; i < 3; i++) {
        total = sumarTiempos(total, etapas[i]);
    }

    cout << "Tiempo total: " << total.horas << "h "
         << total.minutos << "m " << total.segundos << "s" << endl;
    return 0;
}
```

**Ejercicio 12.4.** Con Ana (`14/5/2006`) y Luis (`20/11/2005`), la salida es `Luis nació primero.`.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Fecha {
    int dia;
    int mes;
    int anio;
};

struct Persona {
    string nombre;
    Fecha nac;
};

bool mismaFecha(Fecha a, Fecha b) {
    return a.dia == b.dia && a.mes == b.mes && a.anio == b.anio;
}

bool esAnterior(Fecha a, Fecha b) {
    if (a.anio != b.anio) {
        return a.anio < b.anio;
    }
    if (a.mes != b.mes) {
        return a.mes < b.mes;
    }
    return a.dia < b.dia;
}

int main() {
    Persona p1 = {"Ana", {14, 5, 2006}};
    Persona p2 = {"Luis", {20, 11, 2005}};

    if (mismaFecha(p1.nac, p2.nac)) {
        cout << p1.nombre << " y " << p2.nombre << " nacieron el mismo día." << endl;
    } else if (esAnterior(p1.nac, p2.nac)) {
        cout << p1.nombre << " nació primero." << endl;
    } else {
        cout << p2.nombre << " nació primero." << endl;
    }
    return 0;
}
```

**Ejercicio 12.5.** Con los datos de ejemplo, en `Con alergia` aparecen Ana y Marta (`2` personas), y en `Sin alergia` aparecen Luis, Pedro y Sofía (`3` personas).

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Persona {
    string nombre;
    bool alergia;
};

int main() {
    const int N = 5;
    Persona personas[N] = {
        {"Ana", true},
        {"Luis", false},
        {"Marta", true},
        {"Pedro", false},
        {"Sofía", false}
    };

    Persona conAlergia[N];
    Persona sinAlergia[N];
    int nCon = 0;
    int nSin = 0;

    for (int i = 0; i < N; i++) {
        if (personas[i].alergia) {
            conAlergia[nCon] = personas[i];
            nCon++;
        } else {
            sinAlergia[nSin] = personas[i];
            nSin++;
        }
    }

    cout << "Con alergia (" << nCon << "):" << endl;
    for (int i = 0; i < nCon; i++) {
        cout << "- " << conAlergia[i].nombre << endl;
    }

    cout << "Sin alergia (" << nSin << "):" << endl;
    for (int i = 0; i < nSin; i++) {
        cout << "- " << sinAlergia[i].nombre << endl;
    }
    return 0;
}
```

**Ejercicio 12.6.** Hay dos errores:

1. Falta el punto y coma `;` después de la llave de cierre `}` del `struct Estudiante`, lo que provoca un error de compilación. Corrección: escribir `};`.
2. `subirNota` recibe `Estudiante e` por valor (una copia), así que `e.nota += puntos;` no modifica `est` en `main`. Corrección: cambiar el tipo de retorno a `Estudiante`, devolver `e` con `return e;` y reasignar en `main` (`est = subirNota(est, 5);`).

Programa corregido (salida: `Pedro: 79`):

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int nota;
};

Estudiante subirNota(Estudiante e, int puntos) {
    e.nota += puntos;
    return e;
}

int main() {
    Estudiante est = {"Pedro", 74};
    est = subirNota(est, 5);
    cout << est.nombre << ": " << est.nota << endl;
    return 0;
}
```

## Unidad 13: Introducción a punteros

**Ejercicio 13.1.** La salida es `a = 8, b = 20, *p = 20`.

Traza paso a paso:

1. `int a = 5; int b = 12; int* p = &a;` → `p` apunta a `a` (`5`).
2. `*p = 8;` → modifica el valor al que apunta `p`, así que `a` pasa a valer `8`.
3. `p = &b;` → ahora `p` apunta a `b` (`12`); `a` sigue valiendo `8`.
4. `*p += a;` → suma `a` (`8`) al valor apuntado por `p` (`b`), así que `b` pasa a valer `20` (y `*p` también vale `20`).

**Ejercicio 13.2.** Con `{14, 3, 27, 9, 18}`, la salida es `Máximo: 27` y `Mínimo: 3`.

```cpp
#include <iostream>
using namespace std;

void maxMin(int* v, int n, int* max, int* min) {
    *max = v[0];
    *min = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] > *max) {
            *max = v[i];
        }
        if (v[i] < *min) {
            *min = v[i];
        }
    }
}

int main() {
    int datos[5] = {14, 3, 27, 9, 18};
    int mayor, menor;

    maxMin(datos, 5, &mayor, &menor);

    cout << "Máximo: " << mayor << endl;
    cout << "Mínimo: " << menor << endl;
    return 0;
}
```

**Ejercicio 13.3.** Con `{4, 7, 2, 9}`, la salida es `8 14 4 18`.

```cpp
#include <iostream>
using namespace std;

void duplicar(int* v, int n) {
    int* p = v;
    for (int i = 0; i < n; i++) {
        *p *= 2;
        p++;
    }
}

int main() {
    int datos[4] = {4, 7, 2, 9};
    duplicar(datos, 4);

    for (int i = 0; i < 4; i++) {
        cout << datos[i] << " ";
    }
    cout << endl;
    return 0;
}
```

**Ejercicio 13.4.** Con las fechas `14 5 2006` y `20 11 2005`, imprime ambas fechas y muestra `La primera fecha NO es anterior a la segunda.`.

```cpp
#include <iostream>
using namespace std;

struct Fecha {
    int dia;
    int mes;
    int anio;
};

void leerFecha(Fecha* f) {
    cout << "Día, mes y año: ";
    cin >> f->dia >> f->mes >> f->anio;
}

void imprimirFecha(Fecha* f) {
    cout << f->dia << "/" << f->mes << "/" << f->anio;
}

bool esAnterior(Fecha* a, Fecha* b) {
    if (a->anio != b->anio) {
        return a->anio < b->anio;
    }
    if (a->mes != b->mes) {
        return a->mes < b->mes;
    }
    return a->dia < b->dia;
}

int main() {
    Fecha f1, f2;
    leerFecha(&f1);
    leerFecha(&f2);

    cout << "Fecha 1: ";
    imprimirFecha(&f1);
    cout << endl;

    cout << "Fecha 2: ";
    imprimirFecha(&f2);
    cout << endl;

    if (esAnterior(&f1, &f2)) {
        cout << "La primera fecha es anterior a la segunda." << endl;
    } else {
        cout << "La primera fecha NO es anterior a la segunda." << endl;
    }
    return 0;
}
```

**Ejercicio 13.5.** Al encontrar `30`, lo reemplaza por `99` y el arreglo queda `10 25 99 45 50`; luego informa que `12` no se encontró.

```cpp
#include <iostream>
using namespace std;

int* buscar(int* v, int n, int valor) {
    for (int i = 0; i < n; i++) {
        if (*(v + i) == valor) {
            return v + i;
        }
    }
    return nullptr;
}

int main() {
    int datos[5] = {10, 25, 30, 45, 50};

    int* res = buscar(datos, 5, 30);
    if (res != nullptr) {
        *res = 99;
    }

    for (int i = 0; i < 5; i++) {
        cout << datos[i] << " ";
    }
    cout << endl;

    int* otro = buscar(datos, 5, 12);
    if (otro == nullptr) {
        cout << "12 no se encontró en el arreglo." << endl;
    }
    return 0;
}
```

**Ejercicio 13.6.** Hay dos errores:

1. Dentro de `subirNota`, `e` es un puntero (`Estudiante*`), por lo que `e.nota` no compila. Corrección: usar el operador flecha `e->nota += puntos;`.
2. En `main`, `p` vale `nullptr` y se pasa directamente a `subirNota(p, 5)`, lo que intenta desreferenciar un puntero nulo y hace que el programa falle al ejecutarse. Corrección: apuntar `p` a `ana` (`Estudiante* p = &ana;`) o llamar directamente a `subirNota(&ana, 5);`.

Programa corregido (salida: `Ana: 85`):

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Estudiante {
    string nombre;
    int nota;
};

void subirNota(Estudiante* e, int puntos) {
    if (e != nullptr) {
        e->nota += puntos;
    }
}

int main() {
    Estudiante ana = {"Ana", 80};
    Estudiante* p = &ana;
    subirNota(p, 5);
    cout << ana.nombre << ": " << ana.nota << endl;
    return 0;
}
```
