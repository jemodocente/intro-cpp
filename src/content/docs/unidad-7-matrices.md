---
title: "Unidad 7: Matrices (arreglos bidimensionales)"
description: "Matrices: declaración, recorrido con ciclos anidados y operaciones por filas y columnas."
sidebar:
    order: 8
---

Una matriz es una tabla de filas y columnas. Piensa en una hoja de cálculo, en el mapa de un cine o en un tablero de Sudoku. Cada casilla se ubica con **dos** índices: primero la fila y luego la columna.

### 7.1 Declarar y usar una matriz

```cpp
int tabla[3][4];       // 3 filas y 4 columnas
tabla[0][0] = 5;       // fila 0, columna 0 (esquina superior izquierda)
tabla[2][3] = 9;       // fila 2, columna 3 (última fila, última columna)
cout << tabla[2][3] << endl;   // 9
```

- El primer número entre corchetes es la cantidad de filas, y el segundo la de columnas.
- Como en los vectores, los índices empiezan en **0**. Una matriz de 3 × 4 tiene filas 0, 1 y 2, y columnas 0, 1, 2 y 3.
- Para ubicar una casilla, piensa en el mapa de un cine: primero la fila y después el asiento.

### 7.2 Inicializar una matriz

```cpp
int m[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};
```

Visualmente, la matriz queda así:

```
1 2 3
4 5 6
```

### 7.3 Recorrer una matriz con ciclos anidados

Para recorrer una matriz usas dos ciclos: el exterior recorre las filas (`i`) y el interior recorre las columnas (`j`).

```cpp
int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int filas = 2;
int columnas = 3;

for (int i = 0; i < filas; i++) {
    for (int j = 0; j < columnas; j++) {
        cout << m[i][j] << " ";
    }
    cout << endl;
}
```

**Salida:**

```
1 2 3
4 5 6
```

Haz la traza: con `i = 0`, el ciclo interior imprime 1, 2 y 3, y luego se salta a la línea siguiente. Recién entonces `i` pasa a valer 1, y se imprime la segunda fila.

### 7.4 Sumas por fila y por columna

Para sumar **todos** los valores, un solo acumulador basta:

```cpp
int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int suma = 0;

for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 3; j++) {
        suma += m[i][j];
    }
}
cout << "Suma total: " << suma << endl;   // 21
```

Para sumar **cada fila** por separado, el acumulador se reinicia en cada fila:

```cpp
for (int i = 0; i < 2; i++) {
    int sumaFila = 0;              // se reinicia en cada fila, a propósito
    for (int j = 0; j < 3; j++) {
        sumaFila += m[i][j];
    }
    cout << "Fila " << i << ": " << sumaFila << endl;
}
```

**Salida:** `Fila 0: 6` y `Fila 1: 15`.

Fíjate en la diferencia con la sección 4.4. Allí reiniciar el acumulador era un error. Aquí es correcto, porque cada fila necesita su propio total. Antes de escribir un acumulador, pregúntate: ¿necesito un total o varios?

### 7.5 Pasar una matriz a una función

```cpp
void imprimir(int m[][3], int filas) {
    for (int i = 0; i < filas; i++) {
        for (int j = 0; j < 3; j++) {
            cout << m[i][j] << " ";
        }
        cout << endl;
    }
}

int main() {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    imprimir(m, 2);
    return 0;
}
```

En el parámetro, la cantidad de columnas debe escribirse de forma explícita (aquí, `[3]`), porque el compilador necesita conocerla para ubicar cada casilla. La cantidad de filas se pasa como un parámetro normal.

### 7.6 Trampas comunes

- **Confundir filas y columnas:** en una matriz `int m[3][4]`, `m[3][1]` está fuera de rango, porque las filas válidas son 0, 1 y 2.
- **Usar la variable equivocada en un ciclo:** si una matriz tiene más columnas que filas, un ciclo que recorre las columnas con la variable de filas dejará casillas sin visitar, o se saldrá del rango.

### 7.7 Ejercicios

★ **Ejercicio 7.1.** Declara una matriz de 2 × 2, asígnale valores que tú elijas e imprímela con el formato de la sección 7.3.

★ **Ejercicio 7.2.** Crea una matriz de 3 × 3 con los números del 1 al 9, colocados en orden fila por fila. Imprime la diagonal principal (las casillas `m[0][0]`, `m[1][1]` y `m[2][2]`) con un solo ciclo.

_Pista:_ en la diagonal, fila y columna tienen el mismo índice.

★★ **Ejercicio 7.3.** Sobre la matriz `{{1, 2, 3}, {4, 5, 6}}`, calcula la suma de cada columna. La salida esperada es: Columna 0: 5, Columna 1: 7, Columna 2: 9.

_Pista:_ ahora el ciclo exterior recorre las columnas y el interior recorre las filas.

★★ **Ejercicio 7.4.** Crea una matriz de 3 × 3 con valores que tú escojas y cuenta cuántos de ellos son mayores que 5.

★★★ **Ejercicio 7.5.** Escribe `int sumaMatriz(int m[][3], int filas)`, que devuelva la suma de todos los valores de la matriz. Llámala desde `main` con una matriz de 2 × 3.

★★★ **Ejercicio 7.6.** Escribe `void imprimirTranspuesta(int m[][3])`, que imprima la matriz transpuesta de una matriz 3 × 3. La transpuesta cambia filas por columnas. Recuerda: la matriz original no debe modificarse.

_Pista:_ en lugar de `m[i][j]`, la transpuesta usa `m[j][i]`.

★★★ **Ejercicio 7.7. Caza de errores.** El siguiente código debería llenar una matriz de 3 × 4. Tiene dos problemas. Encuéntralos y explica cada uno.

```cpp
int m[3][4];
for (int i = 0; i <= 3; i++) {
    for (int j = 0; j < 3; j++) {
        m[i][j] = i + j;
    }
}
```
