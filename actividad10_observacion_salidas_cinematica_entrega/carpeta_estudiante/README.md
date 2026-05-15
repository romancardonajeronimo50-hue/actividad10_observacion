# Semana 10: Observación de resultados y salidas

## Actividad

**¿El sistema muestra lo que debe mostrar?**

Proyecto web: **Validador de Salidas Rurales**.

Este artefacto permite ingresar datos de producción rural, observar la salida generada por el sistema, interpretar si el mensaje corresponde a error, advertencia o éxito, y comparar el resultado obtenido contra el resultado esperado.

---

## Objetivo funcional

Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.

---

## Archivos del proyecto

```text
carpeta_estudiante/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── pruebas/
│   ├── casos_prueba.md
│   └── test-validaciones.js
├── docs/
│   └── bitacora_tecnica.md
└── evidencias/
    ├── cuestionario_glosario.md
    ├── validacion_resultados.md
    └── capturas/
        ├── 01-pagina-final.png
        └── 02-casos-prueba.png
```

---

## Cómo ejecutar

1. Abrir la carpeta `carpeta_estudiante` en Visual Studio Code.
2. Abrir `index.html` con Live Server o directamente en Google Chrome.
3. Presionar `F12` o `Ctrl + Shift + I` para abrir la consola del navegador.
4. Verificar que no aparezcan errores críticos en rojo.
5. Usar el botón **Validar salida** para una prueba manual.
6. Usar el botón **Ejecutar casos de prueba** para comparar esperado vs. obtenido.

---

## Funcionalidades implementadas

- Captura de día o fecha.
- Captura de litros de leche.
- Captura de kilos de maíz.
- Captura de responsable.
- Validación de campos obligatorios.
- Conversión real de cantidades a número.
- Rechazo de letras en campos numéricos.
- Rechazo de cantidades negativas.
- Advertencia para cantidad en cero.
- Advertencia para producción baja.
- Advertencia para cantidades inusualmente altas.
- Mensajes claros de error, advertencia y éxito.
- Comparación entre resultado esperado y resultado obtenido.
- Tabla de casos de prueba.
- Historial de salidas observadas.
- Exportación de resultados a CSV y JSON.
- Diseño responsive con estilo rural cinematográfico.
- Accesibilidad básica con `aria-live`, `scope`, `skip link` y foco visible.

---

## Casos de prueba principales

| Nº | Entrada | Resultado esperado | Resultado obtenido | Estado |
|---:|---|---|---|---|
| 1 | Lunes, leche 10, maíz 20, Ana | Éxito | Éxito | Cumple |
| 2 | Día vacío, leche 10, maíz 20, Ana | Error | Error | Cumple |
| 3 | Martes, leche abc, maíz 20, Luis | Error | Error | Cumple |
| 4 | Miércoles, leche -5, maíz 15, Marta | Error | Error | Cumple |
| 5 | Jueves, leche 0, maíz 12, Pedro | Advertencia | Advertencia | Cumple |
| 6 | Viernes, leche 3, maíz 8, Sofía | Advertencia | Advertencia | Cumple |
| 7 | Sábado, leche 99999, maíz 2000, Elena | Advertencia | Advertencia | Cumple |

---

## Pruebas técnicas ejecutadas

Desde la carpeta `carpeta_estudiante`:

```bash
node --check js/app.js
node pruebas/test-validaciones.js
```

Resultado esperado:

```text
Todas las pruebas del validador pasaron correctamente.
```

---

## Observación inicial

Con los datos `Lunes`, `leche 10`, `maíz 20` y `Ana`, el sistema muestra un mensaje de éxito. La salida es clara porque informa que el registro fue validado, muestra el responsable y calcula un total numérico correcto de 30 unidades combinadas.

---

## Mejora aplicada

La mejora principal fue reemplazar una lógica inicial que podía sumar textos por una validación real. Ahora el sistema convierte los datos a número, detecta errores de entrada, diferencia error de advertencia y éxito, y compara si cada salida cumple el objetivo funcional.

---

## Conclusión

El sistema cumple el objetivo funcional porque valida entradas rurales, evita procesar datos incompletos o inválidos, advierte sobre valores sospechosos y presenta mensajes comprensibles para el usuario. La tabla de casos permite observar de forma directa la diferencia entre resultado esperado y resultado obtenido, lo cual fortalece el proceso de diagnóstico web.

---

## Pendiente por el estudiante

- Escribir el nombre real del estudiante en los archivos de evidencia.
- Subir el proyecto a GitHub si el docente lo solicita.
- Agregar capturas propias de VS Code y consola del navegador.
