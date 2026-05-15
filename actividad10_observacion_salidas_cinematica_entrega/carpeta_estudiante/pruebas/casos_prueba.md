# Casos de prueba - Validador de Salidas Rurales

## Objetivo

Comprobar que el sistema muestra la salida correcta según los datos ingresados.

| Nº | Caso | Entrada | Resultado esperado | Criterio de aceptación |
|---:|---|---|---|---|
| 1 | Datos normales | Día: Lunes, leche: 10, maíz: 20, responsable: Ana | Éxito | Debe validar el registro y calcular total numérico. |
| 2 | Campo vacío | Día vacío, leche: 10, maíz: 20, responsable: Ana | Error | Debe indicar que falta un campo obligatorio. |
| 3 | Dato no numérico | Día: Martes, leche: abc, maíz: 20, responsable: Luis | Error | Debe indicar que la cantidad debe ser un número válido. |
| 4 | Cantidad negativa | Día: Miércoles, leche: -5, maíz: 15, responsable: Marta | Error | Debe rechazar cantidades negativas. |
| 5 | Cantidad cero | Día: Jueves, leche: 0, maíz: 12, responsable: Pedro | Advertencia | Debe advertir que una cantidad está en cero. |
| 6 | Producción baja | Día: Viernes, leche: 3, maíz: 8, responsable: Sofía | Advertencia | Debe advertir que la producción es baja. |
| 7 | Cantidad inusualmente alta | Día: Sábado, leche: 99999, maíz: 2000, responsable: Elena | Advertencia | Debe pedir revisión del dato por ser inusual. |

## Resultado final

Los siete casos cumplen después de corregir la lógica de validación y comparación de resultados.
