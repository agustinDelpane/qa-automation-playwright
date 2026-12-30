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

   git clone https://github.com/agustinDelpane/qa-automation-playwright.git
   cd qa-automation-playwright

2. Instalar las dependencias del proyecto:

   npm install

3. Instalar los navegadores de Playwright:

   npx playwright install

## Ejecución de los tests

- Ejecutar todas las pruebas (Chromium y Firefox):

  npx playwright test

- Ejecutar únicamente el flujo E2E de checkout:

  npx playwright test tests/checkout.spec.ts

- Ejecutar las pruebas visualizando el navegador:

  npx playwright test --headed

## Pruebas implementadas

1. Sanity Test (`tests/sanity.spec.ts`)

El archivo `tests/sanity.spec.ts` contiene una prueba inicial que navega hacia la URL base configurada (`https://www.saucedemo.com`), verifica mediante una assertion que el título de la página sea Swag Labs y comprueba que el botón Login se encuentre visible en pantalla.

2. Suite Funcional (`tests/functional.spec.ts`)
- Smoke Test de pantalla inicial: Comprueba que los campos Username, Password y el botón Login estén visibles al cargar la página.
- Login exitoso: Completa el formulario con credenciales válidas, ejecuta el inicio de sesión y valida la redirección a /inventory.html junto con la visualización del título Products.
- Validación negativa de login: Intenta iniciar sesión con credenciales incorrectas y verifica la aparición del mensaje de error correspondiente.

3. Flujo E2E de Checkout (`tests/checkout.spec.ts`)
- Recorre el proceso completo de compra en SauceDemo: inicio de sesión válido, selección de dos productos (Sauce Labs Backpack y Sauce Labs Bike Light), validación de los elementos y el contador en el carrito, carga de datos de envío y confirmación final de la orden.

## Configuración de evidencias ante fallos

En `playwright.config.ts`, dentro de `use`, se encuentran configuradas las opciones para generar evidencias automáticamente cuando una prueba falla:

- `screenshot: 'only-on-failure'`: guarda una captura de pantalla del momento del error.
- `trace: 'retain-on-failure'`: conserva el archivo `trace.zip` únicamente en tests fallidos para su análisis mediante `npx playwright show-trace ruta/al/trace.zip`.

## Diagnóstico de fallo controlado

El análisis de la traza generada tras provocar un fallo intencional en el flujo E2E se encuentra documentado en [docs/diagnostico-preentrega-3.md](./docs/diagnostico-preentrega-3.md).