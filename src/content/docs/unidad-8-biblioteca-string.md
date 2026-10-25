---
title: "Unidad 8: La biblioteca string"
description: "La biblioteca string: lectura con cin y getline, longitud, concatenación y métodos básicos."
sidebar:
    order: 9
---

Hasta ahora has trabajado con números y caracteres sueltos. Para manejar **texto** completo, como un nombre o una frase, usas el tipo `string`, que pertenece a la biblioteca `<string>`. Un `string` es una secuencia de caracteres, por ejemplo `"Hola"` o `"C++ es divertido"`.

Recuerda la diferencia: un `char` usa comillas simples (`'A'`) y guarda un solo carácter. Un `string` usa comillas dobles (`"A"`) y puede guardar muchos.

### 8.1 Declarar y mostrar un string

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string nombre = "Ana";
    cout << "Hola, " << nombre << endl;
    return 0;
}
```

**Salida:** `Hola, Ana`

Sin la línea `#include <string>`, el compilador no reconocerá el tipo `string`.

### 8.2 Leer texto: cin o getline

Hay dos formas de leer texto desde el teclado, y cada una tiene un uso distinto:

```cpp
string nombre;
cin >> nombre;             // lee una sola palabra: se detiene en el primer espacio
```

```cpp
string frase;
getline(cin, frase);       // lee la línea completa, incluidos los espacios
```

Si escribes “Ana María” y usas `cin >> nombre`, solo se guarda “Ana”. Para frases completas, usa `getline`.

_Cuidado:_ después de `cin >> numero`, el salto de línea que escribiste queda en el teclado. Si luego usas `getline`, leerá una línea vacía. Por eso, en esta guía, no mezcles `cin >>` con `getline` en el mismo bloque de lectura.

### 8.3 Longitud de un string

```cpp
string palabra = "programa";
cout << palabra.length() << endl;   // 8
```

`length()` cuenta todos los caracteres, incluidos los espacios. Si el compilador advierte sobre “signed/unsigned” al comparar `length()` con un `int`, no es un error grave por ahora.

### 8.4 Concatenar y comparar

```cpp
string a = "Hola";
string b = "Mundo";
string c = a + " " + b;    // concatenación: "Hola Mundo"
cout << c << endl;

if (a == "Hola") {
    cout << "Son iguales" << endl;
}
```

El operador `+` une textos. El operador `==` compara el contenido completo. A diferencia de los arreglos de la Unidad 6, con `string` sí puedes usar `==`.

### 8.5 Acceder a caracteres individuales

Cada carácter de un `string` tiene un índice, que empieza en 0, igual que en los arreglos.

```cpp
string palabra = "casa";
cout << palabra[0] << endl;   // c
cout << palabra[3] << endl;   // a
palabra[0] = 'C';             // ahora la palabra es "Casa"
```

Recuerda: `palabra[4]` no existe, porque los índices válidos van del 0 al 3.

### 8.6 Métodos útiles

Un método es una función que pertenece a un `string` y se llama con un punto.

```cpp
string s = "programa";
cout << s.substr(0, 3) << endl;   // pro (desde la posición 0, 3 caracteres)
cout << s.find("gra") << endl;    // 3 (posición donde empieza "gra")
cout << s.empty() << endl;        // 0 (false: el texto no está vacío)
```

- `substr(inicio, cantidad)` devuelve una parte del texto.
- `find(texto)` devuelve la posición donde empieza el texto buscado. Si no lo encuentra, devuelve `string::npos`, un valor especial que no es una posición válida.
- `empty()` indica si el texto no tiene caracteres.

### 8.7 Arreglos de strings y recorrido de caracteres

Puedes crear arreglos de strings, igual que los de números:

```cpp
string palabras[3] = {"sol", "estrella", "luna"};
for (int i = 0; i < 3; i++) {
    cout << palabras[i].length() << endl;   // 3, 8 y 4
}
```

Para revisar cada carácter de un texto, usa un `for` con su longitud. Este programa cuenta las vocales:

```cpp
string texto = "programacion";
int vocales = 0;

for (int i = 0; i < texto.length(); i++) {
    char c = texto[i];
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
        vocales++;
    }
}

cout << "Vocales: " << vocales << endl;   // 5
```

### 8.8 Trampas comunes

- **Olvidar `#include <string>`.**
- **Usar comillas simples con un texto:** `'Hola'` no es válido. Un texto va entre comillas dobles.
- **Mezclar `cin >>` con `getline`** sin pensar en el salto de línea (sección 8.2).
- **Índice fuera de rango:** igual que en los arreglos, `frase[10]` en un texto de 10 caracteres es un error.

### 8.9 Ejercicios

★ **Ejercicio 8.1.** Pide tu nombre completo con `getline` y muestra cuántos caracteres tiene, incluidos los espacios.

★ **Ejercicio 8.2.** Pide dos palabras con `cin >>` y muestra la unión de ambas separadas por un espacio.

★★ **Ejercicio 8.3.** Pide una contraseña y luego una confirmación. Muestra “Coinciden” o “No coinciden”.

★★ **Ejercicio 8.4.** Pide una palabra y muestra cuántas vocales tiene.

_Pista:_ revisa el programa de la sección 8.7.

★★ **Ejercicio 8.5.** Pide una frase y muestra cuántos espacios contiene.

_Pista:_ recorre la frase con un `for` y compara cada carácter con `' '`.

★★★ **Ejercicio 8.6.** Pide una palabra y muestra si es palíndromo, es decir, si se lee igual de izquierda a derecha que de derecha a izquierda. Ejemplos: “ana” y “reconocer”.

_Pista:_ compara la casilla `i` con la casilla `longitud - 1 - i`.

★★★ **Ejercicio 8.7.** Escribe `string invertir(string s)`, que devuelva el texto al revés. Por ejemplo, “hola” se convierte en “aloh”.

_Pista:_ empieza con un `string` vacío y, en un ciclo que vaya del final al principio, añade cada carácter con `+=`. A diferencia de un arreglo, un `string` sí puede devolverse con `return`.

★★★ **Ejercicio 8.8. Caza de errores.** El siguiente código tiene dos problemas. Encuéntralos y explícalos.

```cpp
string frase = "Hola mundo";
cout << frase[10] << endl;

string nombre;
cin >> nombre;
cout << "Escribe tu apellido: ";
getline(cin, nombre);
```

_Pista:_ ¿cuántos caracteres tiene `frase`? Y piensa qué queda en el teclado después de `cin >> nombre`.
