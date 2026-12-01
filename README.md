# QA Automation con Playwright y TypeScript

Proyecto base de automatización de pruebas End-to-End (E2E) desarrollado con Playwright Test y TypeScript, configurado para ejecutar pruebas funcionales sobre [SauceDemo](https://www.saucedemo.com/).

## Tecnologías utilizadas

- Playwright Test
- TypeScript
- Node.js

## Requisitos previos

- Node.js (versión 18 o superior recomendada) y npm.

## Instalación

1. Clonar el repositorio e ingresar a la carpeta del proyecto:

   git clone [https://github.com/agustinDelpane/qa-automation-playwright.git](https://github.com/agustinDelpane/qa-automation-playwright.git)
   cd qa-automation-playwright

2. Instalar las dependencias del proyecto:

   npm install

3. Instalar los navegadores de Playwright:

   npx playwright install


## Ejecución de los tests

- Ejecutar todas las pruebas (Chromium y Firefox):

  npx playwright test

- Ejecutar las pruebas visualizando el navegador:

  npx playwright test --headed

## Sanity Test desarrollado

El archivo `tests/sanity.spec.ts` contiene una prueba inicial que navega hacia la URL base configurada (`https://www.saucedemo.com`), verifica mediante una assertion que el título de la página sea Swag Labs y comprueba que el botón Login se encuentre visible en pantalla.