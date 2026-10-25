# Fundamentos de C++

Guía de repaso en español con diez unidades, ejemplos, ejercicios, lista de verificación y soluciones. Construida con Astro y Starlight.

## Desarrollo local

Usa Node.js 22.22.3 (indicado en `.nvmrc`):

```sh
nvm use
npm ci
npm run dev -- --background
```

Abre `http://localhost:4321/intro-cpp/`. Para gestionar el servidor: `npm run dev -- status`, `npm run dev -- logs` y `npm run dev -- stop`.

## GitHub Pages

Repositorio público: https://github.com/jemodocente/intro-cpp
URL de publicación: https://jemodocente.github.io/intro-cpp/

El workflow `.github/workflows/deploy.yml` compila y publica cada push a `main`. En la configuración del repositorio, **Pages → Source** debe estar en **GitHub Actions**. También se puede ejecutar manualmente desde Actions.

```sh
npm run build
npm run preview
```

La compilación genera `dist/`, incluyendo el índice de búsqueda de Pagefind y el sitemap. `site` y `base` se configuran en `astro.config.mjs`; los enlaces de los componentes usan `import.meta.env.BASE_URL`.

La fuente Literata se distribuye localmente con su licencia en `public/fonts/OFL-Literata.txt`.
