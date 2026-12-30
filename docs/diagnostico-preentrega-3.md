# Diagnóstico de Fallo Controlado - Preentrega 3

## Test analizado
- Archivo: `tests/checkout.spec.ts`
- Nombre del test: `complete E2E checkout process with two products`

## Descripción del fallo provocado
Una vez verificado que el flujo E2E completo (login, selección de dos productos, validación en carrito y confirmación de compra) funcionaba correctamente, se modificó de forma intencional la assertion final del test para esperar el texto `'Pedido rechazado!'` en lugar del mensaje real de confirmación que muestra SauceDemo.

## Resultado esperado
El test esperaba encontrar visible en pantalla el texto `'Pedido rechazado!'` tras hacer clic en Finish en la pantalla de confirmación del checkout.

## Resultado obtenido
La assertion falló por timeout al no encontrar el texto `'Pedido rechazado!'` en el DOM de la página `/checkout-complete.html`.

## Información observada en Trace Viewer
En la vista de Trace Viewer se pudo inspeccionar paso a paso la ejecución y confirmar:
- Timeline y acciones previas: Todas las etapas anteriores (`Login with valid credentials`, `Add two products to cart`, `Verify products in cart` y el envío del formulario de checkout) se ejecutaron con éxito.
- Snapshot del DOM en el fallo: En el momento exacto del error, el navegador mostraba correctamente la página de confirmación con el mensaje real `Thank you for your order!`.
- Error: En la pestaña de errores se visualizó que la assertion `expect(page.getByText('Pedido rechazado!')).toBeVisible()` no pudo localizar el elemento esperado dentro del tiempo configurado.

### Evidencia en Trace Viewer
![Evidencia del fallo en Trace Viewer](./trace-fallo.png)

## Causa identificada
El fallo no se debió a un error en la aplicación ni en los locators de navegación, sino a una discrepancia en el dato esperado de la assertion final, modificada intencionalmente para validar la generación de trazas y capturas ante fallos.

## Corrección aplicada
Se revirtió la assertion final a su valor esperado real:

```ts
await expect(page.getByText('Thank you for your order!')).toBeVisible();
```

Tras el cambio, se volvió a ejecutar `npx playwright test tests/checkout.spec.ts` y la prueba finalizó exitosamente en Chromium y Firefox.