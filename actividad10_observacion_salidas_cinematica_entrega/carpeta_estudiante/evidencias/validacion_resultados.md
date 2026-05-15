# Validación de resultados y salidas

## Objetivo del sistema

Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.

---

## Observación inicial

Al ejecutar la primera prueba manual con los datos `Lunes`, `leche 10`, `maíz 20` y `Ana`, el sistema mostró un mensaje de éxito. La salida fue clara porque indicó que el registro fue validado correctamente, presentó el responsable y calculó el total observado como un valor numérico coherente. La consola no debe mostrar errores críticos al ejecutar esta prueba.

---

## Tabla de pruebas

| Nº | Datos ingresados | Resultado esperado | Resultado obtenido | ¿Cumple? | Interpretación |
|---:|---|---|---|---|---|
| 1 | Lunes, leche 10, maíz 20, Ana | Éxito | Éxito | Sí | Los datos son válidos y el sistema genera una salida correcta. |
| 2 | Día vacío, leche 10, maíz 20, Ana | Error | Error | Sí | El sistema detecta que falta un campo obligatorio. |
| 3 | Martes, leche abc, maíz 20, Luis | Error | Error | Sí | El sistema identifica que una cantidad no es numérica. |
| 4 | Miércoles, leche -5, maíz 15, Marta | Error | Error | Sí | El sistema rechaza cantidades negativas. |
| 5 | Jueves, leche 0, maíz 12, Pedro | Advertencia | Advertencia | Sí | El sistema permite revisar el dato porque una cantidad está en cero. |
| 6 | Viernes, leche 3, maíz 8, Sofía | Advertencia | Advertencia | Sí | El sistema advierte que la producción registrada es baja. |
| 7 | Sábado, leche 99999, maíz 2000, Elena | Advertencia | Advertencia | Sí | El sistema advierte que la cantidad es inusualmente alta. |

---

## Mensajes interpretados

1. **Mensaje:** “Error: la cantidad debe ser un número válido. Revise litros de leche y kilos de maíz.”  
   **Interpretación:** El sistema detecta que el usuario escribió un valor no numérico y evita procesar el registro.

2. **Mensaje:** “Advertencia: la cantidad es inusualmente alta. Revise el dato antes de reportarlo.”  
   **Interpretación:** El sistema permite observar el registro, pero recomienda revisar el valor porque puede tratarse de un dato mal digitado.

---

## Mejora aplicada en el código

Se mejoró la función `procesarRegistro()` para convertir cantidades a número, detectar campos vacíos, rechazar valores negativos, identificar valores no numéricos y clasificar correctamente la salida como error, advertencia o éxito. También se mejoró `validarObjetivo()` para comparar el resultado esperado con el resultado obtenido sin fallar por mayúsculas, tildes o diferencias de escritura.

---

## Conclusión

Después de las correcciones, el sistema cumple el objetivo funcional. La página ya no acepta datos inválidos como si fueran correctos, diferencia claramente entre error, advertencia y éxito, y permite observar si cada caso de prueba cumple el resultado esperado. Esto mejora la calidad del artefacto porque la salida del sistema es comprensible, verificable y útil para tomar decisiones antes de reportar producción rural.
