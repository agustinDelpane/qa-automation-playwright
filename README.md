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

## Pruebas implementadas

1. Sanity Test desarrollado `tests/sanity.spec.ts`

El archivo `tests/sanity.spec.ts` contiene una prueba inicial que navega hacia la URL base configurada (`https://www.saucedemo.com`), verifica mediante una assertion que el título de la página sea Swag Labs y comprueba que el botón Login se encuentre visible en pantalla.### 2. Suite Funcional (`tests/functional.spec.ts`)

2. Suite Funcional (`tests/functional.spec.ts`)
- Smoke Test de pantalla inicial: Comprueba que los campos Username, Password y el botón Login estén visibles al cargar la página.
- Login exitoso: Completa el formulario con credenciales válidas, ejecuta el inicio de sesión y valida la redirección a /inventory.html junto con la visualización del título Products.
- Validación negativa de login: Intenta iniciar sesión con credenciales incorrectas y verifica la aparición del mensaje de error correspondiente.