# Bitácora técnica - Semana 10

## Proyecto

Validador de Salidas Rurales.

## Diagnóstico inicial

La versión base mostraba una salida, pero la función principal no validaba de forma completa los datos. El riesgo principal era que el sistema tratara valores inválidos como registros correctos.

## Problemas detectados

| Nº | Archivo | Problema | Corrección aplicada | Resultado |
|---:|---|---|---|---|
| 1 | `js/app.js` | La suma podía concatenar textos en lugar de sumar números. | Se convirtió leche y maíz con `Number()`. | Total numérico correcto. |
| 2 | `js/app.js` | No se rechazaban campos vacíos de forma específica. | Se detectan campos faltantes y se muestra error claro. | Salida de error clara. |
| 3 | `js/app.js` | No se diferenciaba error, advertencia y éxito. | Se clasificó cada resultado según reglas. | Mensajes interpretables. |
| 4 | `js/app.js` | No se comparaba esperado vs. obtenido. | Se implementó `validarObjetivo()`. | Casos de prueba verificables. |
| 5 | `css/styles.css` | Faltaban clases visuales para los tipos de salida. | Se agregaron estilos para error, advertencia, éxito e información. | Mejor lectura visual. |
| 6 | `index.html` | La interfaz era funcional, pero básica. | Se rediseñó con estructura cinematográfica, accesible y responsive. | Presentación más profesional. |

## Mejoras adicionales

- Historial de salidas observadas.
- Exportación de casos a CSV y JSON.
- Métricas de validaciones, advertencias y errores.
- Diseño responsive.
- Accesibilidad básica.
- Prueba automatizada con Node.js.

## Comandos de verificación

```bash
node --check js/app.js
node pruebas/test-validaciones.js
```

## Resultado

La lógica de validación quedó correcta para los casos definidos en el README. El proyecto se puede abrir directamente en el navegador y no requiere dependencias externas.
