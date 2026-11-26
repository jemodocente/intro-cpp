// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://jemodocente.github.io",
    base: "/intro-cpp",
    trailingSlash: "always",
    integrations: [
        starlight({
            title: "Fundamentos de C++",
            description: "Curso de programación en C++: bases del lenguaje, temas del curso, ejemplos y ejercicios.",
            defaultLocale: "root",
            locales: { root: { label: "Español", lang: "es" } },
            customCss: ["./src/styles/global.css"],
            components: {
                SiteTitle: "./src/components/SiteTitle.astro",
                PageTitle: "./src/components/PageTitle.astro",
            },
            sidebar: [
                { label: "Bienvenida", link: "/" },
                { label: "Bases del lenguaje", items: [
                {
                    label: "Unidad 1: Tu primer programa",
                    link: "/unidad-1-primer-programa/",
                },
                {
                    label: "Unidad 2: Variables y operadores",
                    link: "/unidad-2-variables-y-operadores/",
                },
                {
                    label: "Unidad 3: Decisiones",
                    link: "/unidad-3-decisiones/",
                },
                { label: "Unidad 4: Ciclos", link: "/unidad-4-ciclos/" },
                { label: "Unidad 5: Funciones", link: "/unidad-5-funciones/" },
                ] },
                { label: "Datos y bibliotecas", items: [
                { label: "Unidad 6: Vectores", link: "/unidad-6-vectores/" },
                { label: "Unidad 7: Matrices", link: "/unidad-7-matrices/" },
                {
                    label: "Unidad 8: Biblioteca string",
                    link: "/unidad-8-biblioteca-string/",
                },
                {
                    label: "Unidad 9: Biblioteca cmath",
                    link: "/unidad-9-biblioteca-cmath/",
                },
                ] },
                { label: "Práctica y consulta", items: [
                {
                    label: "Unidad 10: Práctica integradora",
                    link: "/unidad-10-practica-integradora/",
                },
                {
                    label: "Lista de verificación",
                    link: "/lista-verificacion/",
                },
                {
                    label: "Apéndice: Soluciones",
                    link: "/apendice-soluciones/",
                },
                ] },
                { label: "Temas del curso", items: [
                {
                    label: "Unidad 11: Recursividad",
                    link: "/unidad-11-recursividad/",
                },
                {
                    label: "Unidad 12: Estructuras (struct)",
                    link: "/unidad-12-estructuras/",
                },
                {
                    label: "Unidad 13: Introducción a punteros",
                    link: "/unidad-13-punteros/",
                },
                ] },
            ],
        }),
    ],

    vite: {
        plugins: [tailwindcss()],
    },
});
