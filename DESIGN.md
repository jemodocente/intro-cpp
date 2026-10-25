---
{
  "name": "Fundamentos de C++",
  "description": "Manual académico de programación: papel cálido, tinta azul y lectura sostenida.",
  "colors": {
    "paper": "#fbfaf6",
    "ink": "#233648",
    "body-ink": "#3e4b55",
    "accent": "#24566b",
    "accent-high": "#1b4559",
    "accent-low": "#e1ecec",
    "sidebar": "#f2f2eb",
    "inline-code": "#e9eeea",
    "surface": "#f0f2eb",
    "active": "#dfe8e4",
    "course-ink": "#233f50",
    "muted": "#5d6f74",
    "rule": "#6b898b",
    "hairline": "#dce0d8",
    "dark-paper": "#16212b",
    "dark-ink": "#edf1f4",
    "dark-body-ink": "#c3ced5",
    "dark-accent": "#8bc6d8",
    "dark-accent-high": "#b8dfeb",
    "dark-accent-low": "#213f4d",
    "dark-link": "#a4d5e3",
    "dark-sidebar": "#192630",
    "dark-inline-code": "#263b49",
    "dark-surface": "#1c2c37",
    "dark-active": "#29424f",
    "dark-course-ink": "#c9e3ec",
    "dark-muted": "#a4b5bf",
    "dark-rule": "#617984",
    "dark-hairline": "#34434e"
  },
  "typography": {
    "display": {
      "fontFamily": "Literata, Georgia, serif",
      "fontSize": "clamp(2.6rem, 4.1vw, 4rem)",
      "fontWeight": 520,
      "lineHeight": 1.2,
      "letterSpacing": "-0.035em"
    },
    "headline": {
      "fontFamily": "Literata, Georgia, serif",
      "fontSize": "clamp(2.1rem, 3.5vw, 3.15rem)",
      "fontWeight": 520,
      "lineHeight": 1.2,
      "letterSpacing": "-0.035em"
    },
    "section": {
      "fontFamily": "Literata, Georgia, serif",
      "fontSize": "1.85rem",
      "fontWeight": 540,
      "lineHeight": 1.35,
      "letterSpacing": "-0.025em"
    },
    "subsection": {
      "fontFamily": "\"Avenir Next\", \"Segoe UI\", sans-serif",
      "fontSize": "1.25rem",
      "fontWeight": 650,
      "lineHeight": 1.4
    },
    "body": {
      "fontFamily": "\"Avenir Next\", \"Segoe UI\", sans-serif",
      "fontSize": "1rem",
      "lineHeight": 1.8
    },
    "unit-title": {
      "fontFamily": "\"Avenir Next\", \"Segoe UI\", sans-serif",
      "fontSize": "0.91rem",
      "fontWeight": 600,
      "lineHeight": 1.45
    },
    "meta": {
      "fontFamily": "\"Avenir Next\", \"Segoe UI\", sans-serif",
      "fontSize": "0.78rem"
    },
    "code": {
      "fontFamily": "\"SFMono-Regular\", Consolas, \"Liberation Mono\", monospace",
      "fontSize": "0.86rem"
    }
  },
  "rounded": {
    "inline-code": "3px",
    "control": "4px",
    "search": "5px",
    "frame": "6px"
  },
  "spacing": {
    "half": "0.5rem",
    "one": "1rem",
    "one-and-half": "1.5rem",
    "section-inner": "1.75rem",
    "two": "2rem",
    "column": "2.75rem",
    "section": "3.5rem"
  },
  "components": {
    "course-start": {
      "backgroundColor": "{colors.course-ink}",
      "textColor": "{colors.paper}",
      "rounded": "{rounded.control}",
      "padding": "0.8rem 1.1rem"
    },
    "course-start-hover": {
      "backgroundColor": "{colors.accent}",
      "textColor": "{colors.paper}"
    },
    "course-start-dark": {
      "backgroundColor": "{colors.dark-course-ink}",
      "textColor": "{colors.dark-paper}",
      "rounded": "{rounded.control}",
      "padding": "0.8rem 1.1rem"
    },
    "course-start-dark-hover": {
      "backgroundColor": "{colors.dark-link}",
      "textColor": "{colors.dark-paper}"
    },
    "unit-row": {
      "textColor": "{colors.ink}",
      "padding": "1.05rem 0.3rem"
    },
    "unit-row-hover": {
      "backgroundColor": "{colors.surface}",
      "textColor": "{colors.accent}"
    },
    "sidebar-current": {
      "backgroundColor": "{colors.active}",
      "textColor": "{colors.course-ink}",
      "rounded": "{rounded.control}",
      "padding": "0.6rem 0.7rem"
    },
    "pagination": {
      "rounded": "{rounded.frame}",
      "padding": "1.15rem 1.3rem"
    },
    "brand-mark": {
      "backgroundColor": "{colors.course-ink}",
      "textColor": "{colors.paper}",
      "rounded": "{rounded.control}",
      "width": "2.65rem",
      "height": "2.65rem"
    }
  }
}
---

# Design System: Fundamentos de C++

## Overview

**Creative North Star: "Manual universitario de programación"**

El sistema toma la forma de un manual universitario de programación: títulos de lectura editorial, cuerpo sans y ejemplos en monoespaciada. El fondo cálido y la tinta azul sostienen páginas densas sin convertir cada bloque en una tarjeta.

La misma jerarquía funciona sobre papel oscuro. Los estados activos y las superficies de consulta cambian de tono; la estructura, los divisores y las familias tipográficas se mantienen. Las rutas, búsqueda, navegación y controles de tema pertenecen al marco de Starlight.

**Key Characteristics:**
- Jerarquía editorial con Literata local y cuerpo sans.
- Paleta de papel y tinta azul con equivalentes oscuros.
- Filas, divisores finos y superficies planas para contenido de estudio.
- Navegación persistente en escritorio y menú nativo en móvil.

El registro se deriva de `src/styles/global.css`, `SiteTitle.astro`, `PageTitle.astro`, `CourseOverview.astro` y `astro.config.mjs`. Las capturas de revisión en `.impeccable/review/` confirman la aplicación en escritorio y en marcos móviles de 390 CSS px. El frontmatter contiene las primitivas; el sidecar añade muestras de componentes y metadatos. No constituye una biblioteca nueva.

## Colors

Papel cálido, azules de tinta y superficies desaturadas; los nombres sin prefijo representan claro y `dark-` identifica su correspondiente implementación oscura.

### Primary

- **Accent / Dark Accent:** enlaces y acento de interacción. El texto de enlace oscuro usa `dark-link`, que es distinto del acento general.
- **Course Ink / Dark Course Ink:** monograma, acción de comienzo y texto de navegación activa. Se invierte sobre el fondo del tema para las acciones rellenas.
- **Accent High / Low:** variantes del sistema de acento de Starlight; el tono bajo también sirve para selección de texto.

### Neutral

- **Paper / Dark Paper:** fondo de lectura y texto invertido.
- **Ink / Dark Ink:** títulos y contenido de alta jerarquía; **Body Ink** corresponde al texto corriente.
- **Sidebar:** marco lateral; en oscuro también es el fondo de cabecera.
- **Surface / Active / Inline Code:** capas tonales de consulta, selección de página y código integrado, respectivamente.
- **Muted:** metadatos, descripciones secundarias y subtítulo de la marca.
- **Rule / Hairline:** el primero marca divisiones editoriales; el segundo delimita filas y contenedores.

**The Semantic Theme Rule.** Aplicar los colores mediante las variables semánticas del CSS; cada superficie nueva debe conservar su jerarquía en claro y oscuro.

## Typography

**Display Font:** Literata, con Georgia y serif de reserva. El archivo variable local `public/fonts/literata-latin.ttf` cubre pesos 200–900, usa `font-display: swap` y conserva su licencia OFL en el mismo directorio.

**Body Font:** Avenir Next, Segoe UI, sans-serif.

**Label/Mono Font:** SFMono-Regular, Consolas, Liberation Mono, monospace.

**Character:** la serif aporta una voz de libro de estudio; la sans mantiene clara la explicación, las acciones y la orientación. La monoespaciada corresponde al material de programación y a la numeración.

### Hierarchy

- **Display:** título de portada; usa el token `display`.
- **Headline:** título de lección o consulta; usa `headline`.
- **Section:** encabezados de segundo nivel; usa `section`. El encabezado del temario tiene una variante más compacta (1.65rem).
- **Subsection:** encabezados de tercer nivel; usa `subsection` y una línea inferior.
- **Body:** texto corriente con la altura de línea de `body`; los párrafos se limitan a 73ch. La bienvenida usa altura de línea 1.85.
- **Unit title / Meta:** títulos de filas y metadatos, respectivamente. La descripción de una unidad usa tamaño menor (0.75rem) y altura de línea 1.5.
- **Code:** ejemplos a partir de `code`; el ejemplo inicial usa una variante compacta (0.77rem). El código integrado se escala respecto de su contexto (0.87em).

**The Reading Hierarchy Rule.** Reservar Literata para títulos y secciones; usar sans para explicación y navegación, y monoespaciada para código, salida y numeración de unidades.

## Layout

El marco usa cabecera (5rem), lateral (17.5rem), contenido de lección (49rem) y contenido sin tabla lateral de contenidos (66rem). El relleno horizontal comienza en 2rem y pasa a 3rem desde 72rem. La separación vertical de secciones usa el token `section`; los espacios de columna usan `column`.

La portada implementa una bienvenida y un ejemplo en columnas (1.05fr / 1fr), y un índice de unidades en dos columnas de cinco filas, con lectura de arriba abajo por columna. Estos son patrones de la portada, no una obligación para toda página nueva. Por debajo de 79.99rem la bienvenida pasa a una columna y el ejemplo se limita a 38rem.

Hasta 49.99rem, el marco reduce la cabecera a 4.25rem y el relleno horizontal a 1.25rem. El índice pasa a una lista vertical en su orden original; los recursos se apilan; se conserva el menú móvil nativo. El título de lección usa 2.2rem; el de portada, `clamp(2.2rem, 8vw, 3rem)`; h2 y h3 usan 1.5rem y 1.15rem. Las filas del lateral aumentan a 0.95rem para lectura móvil. Los metadatos y las acciones permiten salto de línea.

En impresión se adopta fondo blanco y tinta azul; se ocultan acciones y recursos de portada, la bienvenida se apila y el título usa 2rem.

## Elevation & Depth

El contenido se separa por líneas finas y variaciones de tono. Los marcos de Expressive Code y los enlaces de paginación declaran `box-shadow: none`. No existe una escala de sombras propia; los controles móviles y los diálogos heredados de Starlight conservan sus tratamientos nativos y no establecen una regla de elevación para el contenido.

**The Flat Content Rule.** Distinguir los bloques de lectura mediante tono, espacio y líneas antes de añadir elevación; los marcos de código y la paginación no llevan sombra.

## Shapes

Predominan esquinas discretas: el token `control` se aplica a marca, acción principal y enlaces del lateral; `search` al botón de búsqueda; `frame` a código y paginación; `inline-code` a código en línea. El índice usa filas abiertas delimitadas por trazos finos, sin cajas individuales. La regla bajo el título de página organiza el comienzo del contenido. Los puntos entre metadatos son separadores pequeños, no chips.

## Components

### Identidad y título de página

La marca es un enlace con monograma tipográfico C++ y dos líneas de texto; el monograma no sustituye el nombre accesible. En móvil el cuadrado pasa de 2.65rem a 2.25rem. El título editorial incluye metadatos de portada, unidad o consulta y un divisor inferior. La numeración de unidad usa dos dígitos.

### Acciones

La acción **Comenzar el repaso** es un enlace relleno, con tinta de curso sobre texto invertido, radio `control` y flecha SVG. El hover cambia al acento de texto en una transición de color (180ms ease). **Explorar el temario** es un enlace subrayado con flecha hacia abajo; los enlaces a recursos usan iconos SVG y subrayado al hover. El foco compartido usa contorno de 2px, separación de 4px y el color semántico de enlace.

### Navegación

El lateral agrupa las unidades con rótulos sans en mayúsculas. Los enlaces tienen relleno (0.6rem 0.7rem), radio `control` y fondo tonal al hover. La página actual usa fondo `active`, texto `course-ink` y peso 700; estos roles se remapean en oscuro. La paginación usa bordes finos, radio `frame` y relleno (1.15rem 1.3rem); su hover añade superficie tonal y refuerza el borde.

### Filas de unidad

Cada enlace contiene número monoespaciado, título, descripción y flecha SVG. Su separación interna es 1rem y su relleno consta en `unit-row`. El hover añade superficie y acento, y mueve la flecha 3px (200ms, curva `cubic-bezier(0.16, 1, 0.3, 1)`). El contenido y la flecha conservan flexibilidad sin recortar texto.

### Código, salida y consulta

Los ejemplos conservan Expressive Code y sus acciones nativas. La salida es una banda de texto monoespaciado con etiqueta secundaria y línea inferior. Las citas usan fondo `surface`, borde de inicio fino y relleno (1.2rem 1.5rem). Las tablas tienen cabecera tonal, bordes finos y relleno de celdas (0.8rem 1rem). No se documentan tarjetas ni campos de formulario nuevos porque no forman parte de los componentes personalizados implementados.

### Búsqueda y tema

Se conservan los controles de Starlight. El botón de búsqueda usa borde fino, radio `search`, fondo del tema y texto de 0.875rem. El selector de tema usa 0.8rem y un ancho mínimo de 10rem para mantener visible su etiqueta completa, incluido Automático. La preferencia de movimiento reducido elimina las transiciones de todos los componentes.

## Do's and Don'ts

### Do:
- Do reutilizar las variables semánticas para que claro y oscuro sigan siendo equivalentes.
- Do conservar foco visible, texto de controles completo y estados activos además del hover.
- Do mantener el contenido en orden de lectura cuando las columnas pasan a una sola.
- Do reutilizar los componentes y las rutas de Starlight para búsqueda, tema, código y navegación.

### Don't:
- Don't sustituir Literata por una fuente de sistema para los títulos editoriales.
- Don't convertir las filas del temario en tarjetas elevadas; su forma implementada depende de líneas y continuidad.
- Don't usar mayúsculas espaciadas como un adorno sobre los títulos; las mayúsculas existentes identifican grupos del menú.
- Don't introducir movimiento obligatorio: la preferencia de movimiento reducido elimina las transiciones.

No se canonizan defectos ni se reparan desviaciones desde esta documentación. El recorte previo del selector Automático se corrigió en el CSS antes de este registro; el ancho mínimo documentado corresponde a esa corrección, no a una excepción visual.
