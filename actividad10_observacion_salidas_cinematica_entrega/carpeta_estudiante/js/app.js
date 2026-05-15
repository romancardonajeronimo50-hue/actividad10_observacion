// Semana 10 - Observación de resultados y salidas
// Versión final corregida: validación, interpretación, comparación objetivo vs. resultado y evidencias exportables.

const objetivoSistema = "Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.";

const casosPrueba = [
  {
    id: 1,
    descripcion: "Datos normales",
    entrada: { dia: "Lunes", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "exito"
  },
  {
    id: 2,
    descripcion: "Campo obligatorio vacío",
    entrada: { dia: "", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "error"
  },
  {
    id: 3,
    descripcion: "Dato no numérico",
    entrada: { dia: "Martes", leche: "abc", maiz: "20", responsable: "Luis" },
    esperadoTipo: "error"
  },
  {
    id: 4,
    descripcion: "Cantidad negativa",
    entrada: { dia: "Miércoles", leche: "-5", maiz: "15", responsable: "Marta" },
    esperadoTipo: "error"
  },
  {
    id: 5,
    descripcion: "Cantidad en cero",
    entrada: { dia: "Jueves", leche: "0", maiz: "12", responsable: "Pedro" },
    esperadoTipo: "advertencia"
  },
  {
    id: 6,
    descripcion: "Producción baja",
    entrada: { dia: "Viernes", leche: "3", maiz: "8", responsable: "Sofía" },
    esperadoTipo: "advertencia"
  },
  {
    id: 7,
    descripcion: "Cantidad inusualmente alta",
    entrada: { dia: "Sábado", leche: "99999", maiz: "2000", responsable: "Elena" },
    esperadoTipo: "advertencia"
  }
];

const STORAGE_KEY = "semana10_salidas_rurales_historial";
let memoriaHistorial = [];
let ultimoReportePruebas = [];
let metricas = {
  validadas: 0,
  advertencias: 0,
  errores: 0
};

function normalizarTexto(valor) {
  return String(valor ?? "").trim();
}

function normalizarTipo(tipo) {
  return normalizarTexto(tipo)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function convertirNumero(valor) {
  const texto = normalizarTexto(valor).replace(",", ".");

  if (texto === "") {
    return Number.NaN;
  }

  return Number(texto);
}

function construirResultado(tipo, mensaje, entrada, extra = {}) {
  return {
    tipo,
    mensaje,
    entrada,
    fechaProceso: new Date().toISOString(),
    ...extra
  };
}

function procesarRegistro(datosOriginales) {
  const datos = {
    dia: normalizarTexto(datosOriginales.dia),
    leche: normalizarTexto(datosOriginales.leche),
    maiz: normalizarTexto(datosOriginales.maiz),
    responsable: normalizarTexto(datosOriginales.responsable)
  };

  const camposVacios = [];

  if (!datos.dia) camposVacios.push("día o fecha");
  if (!datos.leche) camposVacios.push("litros de leche");
  if (!datos.maiz) camposVacios.push("kilos de maíz");
  if (!datos.responsable) camposVacios.push("responsable");

  if (camposVacios.length > 0) {
    return construirResultado(
      "error",
      `Error: faltan campos obligatorios (${camposVacios.join(", ")}). Complete la información antes de validar el registro.`,
      datos,
      { problemas: camposVacios }
    );
  }

  const leche = convertirNumero(datos.leche);
  const maiz = convertirNumero(datos.maiz);

  if (!Number.isFinite(leche) || !Number.isFinite(maiz)) {
    return construirResultado(
      "error",
      "Error: la cantidad debe ser un número válido. Revise litros de leche y kilos de maíz.",
      datos,
      { leche, maiz }
    );
  }

  if (leche < 0 || maiz < 0) {
    return construirResultado(
      "error",
      "Error: la producción no puede tener cantidades negativas. Corrija el dato antes de continuar.",
      datos,
      { leche, maiz }
    );
  }

  const advertencias = [];

  if (leche === 0 || maiz === 0) {
    advertencias.push("una cantidad está en cero");
  }

  if ((leche > 0 && leche < 5) || (maiz > 0 && maiz < 10)) {
    advertencias.push("la producción registrada es baja");
  }

  if (leche > 10000 || maiz > 1500) {
    advertencias.push("la cantidad es inusualmente alta");
  }

  const total = leche + maiz;
  const promedio = total / 2;

  if (advertencias.length > 0) {
    return construirResultado(
      "advertencia",
      `Advertencia: ${advertencias.join("; ")}. Revise el dato antes de reportarlo. Total observado: ${formatearNumero(total)} unidades combinadas.`,
      datos,
      { leche, maiz, total, promedio, advertencias }
    );
  }

  return construirResultado(
    "exito",
    `Éxito: registro validado correctamente para ${datos.responsable}. Total observado: ${formatearNumero(total)} unidades combinadas. Promedio técnico: ${formatearNumero(promedio)}.`,
    datos,
    { leche, maiz, total, promedio, advertencias }
  );
}

function interpretarMensaje(resultado) {
  const tipo = normalizarTipo(resultado.tipo);

  if (tipo === "error") {
    return "Mensaje de error: el sistema encontró datos inválidos o incompletos y no debe procesar el registro hasta corregirlos.";
  }

  if (tipo === "advertencia") {
    return "Mensaje de advertencia: el registro puede analizarse, pero contiene valores que deben revisarse antes de reportarlos oficialmente.";
  }

  if (tipo === "exito") {
    return "Mensaje de éxito: los datos cumplen las reglas básicas y la salida generada es clara para el usuario.";
  }

  return "Mensaje informativo: el sistema muestra una salida neutral que todavía debe revisarse.";
}

function validarObjetivo(resultado, esperadoTipo) {
  const obtenido = normalizarTipo(resultado.tipo);
  const esperado = normalizarTipo(esperadoTipo);
  const cumple = obtenido === esperado;

  return {
    cumple,
    detalle: cumple
      ? `Cumple: el resultado esperado era “${esperadoTipo}” y el sistema obtuvo “${resultado.tipo}”.`
      : `No cumple: se esperaba “${esperadoTipo}”, pero el sistema obtuvo “${resultado.tipo}”.`
  };
}

function formatearNumero(numero) {
  return new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 2
  }).format(numero);
}

function leerHistorial() {
  try {
    const datos = window.localStorage.getItem(STORAGE_KEY);
    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.warn("No se pudo leer localStorage. Se usará memoria temporal.", error);
    return memoriaHistorial;
  }
}

function guardarHistorial(historial) {
  memoriaHistorial = historial;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(historial));
  } catch (error) {
    console.warn("No se pudo guardar en localStorage. Se conserva en memoria temporal.", error);
  }
}

function registrarHistorial(resultado) {
  if (typeof window === "undefined") return;

  const historial = leerHistorial();
  const nuevoRegistro = {
    tipo: resultado.tipo,
    mensaje: resultado.mensaje,
    responsable: resultado.entrada?.responsable || "Sin responsable",
    dia: resultado.entrada?.dia || "Sin día",
    fechaProceso: resultado.fechaProceso
  };

  guardarHistorial([nuevoRegistro, ...historial].slice(0, 6));
}

function obtenerDatosFormulario(elementos) {
  return {
    dia: elementos.dia.value,
    leche: elementos.leche.value,
    maiz: elementos.maiz.value,
    responsable: elementos.responsable.value
  };
}

function crearBadge(texto, clase) {
  const span = document.createElement("span");
  span.className = `badge ${clase}`;
  span.textContent = texto;
  return span;
}

function descargarArchivo(nombre, contenido, tipoMime) {
  const blob = new Blob([contenido], { type: tipoMime });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombre;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
}

function construirCSV(reporte) {
  const encabezados = ["Caso", "Descripcion", "Esperado", "Obtenido", "Cumple", "Interpretacion"];
  const filas = reporte.map((item) => [
    item.caso,
    item.descripcion,
    item.esperado,
    item.obtenido,
    item.cumple ? "Si" : "No",
    item.interpretacion
  ]);

  return [encabezados, ...filas]
    .map((fila) => fila.map((valor) => `"${String(valor).replaceAll('"', '""')}"`).join(","))
    .join("\n");
}

function iniciarInterfaz() {
  const elementos = {
    dia: document.getElementById("dia"),
    leche: document.getElementById("leche"),
    maiz: document.getElementById("maiz"),
    responsable: document.getElementById("responsable"),
    salidaSistema: document.getElementById("salidaSistema"),
    interpretacion: document.getElementById("interpretacion"),
    validacionObjetivo: document.getElementById("validacionObjetivo"),
    tablaPruebas: document.getElementById("tablaPruebas"),
    historialLista: document.getElementById("historialLista"),
    metricValidadas: document.getElementById("metricValidadas"),
    metricAdvertencias: document.getElementById("metricAdvertencias"),
    metricErrores: document.getElementById("metricErrores"),
    btnValidar: document.getElementById("btnValidar"),
    btnCasos: document.getElementById("btnCasos"),
    btnLimpiar: document.getElementById("btnLimpiar"),
    btnExportarCSV: document.getElementById("btnExportarCSV"),
    btnExportarJSON: document.getElementById("btnExportarJSON"),
    btnLimpiarHistorial: document.getElementById("btnLimpiarHistorial")
  };

  function actualizarMetricas(resultado = null, reiniciar = false) {
    if (reiniciar) {
      metricas = { validadas: 0, advertencias: 0, errores: 0 };
    }

    if (resultado) {
      metricas.validadas += 1;
      if (resultado.tipo === "advertencia") metricas.advertencias += 1;
      if (resultado.tipo === "error") metricas.errores += 1;
    }

    elementos.metricValidadas.textContent = String(metricas.validadas);
    elementos.metricAdvertencias.textContent = String(metricas.advertencias);
    elementos.metricErrores.textContent = String(metricas.errores);
  }

  function renderHistorial() {
    const historial = leerHistorial();
    elementos.historialLista.innerHTML = "";

    if (historial.length === 0) {
      const item = document.createElement("li");
      item.textContent = "No hay registros recientes.";
      elementos.historialLista.appendChild(item);
      return;
    }

    historial.forEach((registro) => {
      const item = document.createElement("li");
      const fecha = new Date(registro.fechaProceso).toLocaleString("es-CO");
      item.textContent = `[${registro.tipo.toUpperCase()}] ${registro.dia} · ${registro.responsable} · ${fecha}. ${registro.mensaje}`;
      elementos.historialLista.appendChild(item);
    });
  }

  function mostrarSalida(resultado, esperadoTipo = null, opciones = {}) {
    elementos.salidaSistema.textContent = resultado.mensaje;
    elementos.salidaSistema.className = `salida salida-${resultado.tipo}`;
    elementos.interpretacion.textContent = interpretarMensaje(resultado);

    if (esperadoTipo) {
      const validacion = validarObjetivo(resultado, esperadoTipo);
      elementos.validacionObjetivo.textContent = validacion.detalle;
    } else {
      elementos.validacionObjetivo.textContent = "Validación manual: compara esta salida con el objetivo funcional definido para confirmar si es correcta.";
    }

    if (!opciones.omitirMetricas) {
      actualizarMetricas(resultado);
    }

    if (!opciones.omitirHistorial) {
      registrarHistorial(resultado);
      renderHistorial();
    }

    console.log("Salida generada:", resultado);
  }

  function validarFormulario() {
    const datos = obtenerDatosFormulario(elementos);
    const resultado = procesarRegistro(datos);
    mostrarSalida(resultado);
  }

  function construirCelda(texto) {
    const celda = document.createElement("td");
    celda.innerText = texto;
    return celda;
  }

  function ejecutarCasosPrueba() {
    elementos.tablaPruebas.innerHTML = "";
    ultimoReportePruebas = [];
    actualizarMetricas(null, true);

    casosPrueba.forEach((caso) => {
      const resultado = procesarRegistro(caso.entrada);
      const validacion = validarObjetivo(resultado, caso.esperadoTipo);
      const interpretacion = interpretarMensaje(resultado);

      ultimoReportePruebas.push({
        caso: caso.id,
        descripcion: caso.descripcion,
        esperado: caso.esperadoTipo,
        obtenido: resultado.tipo,
        cumple: validacion.cumple,
        interpretacion
      });

      const fila = document.createElement("tr");
      fila.appendChild(construirCelda(`${caso.id}. ${caso.descripcion}`));
      fila.appendChild(construirCelda(`Día: ${caso.entrada.dia || "(vacío)"}\nLeche: ${caso.entrada.leche}\nMaíz: ${caso.entrada.maiz}\nResponsable: ${caso.entrada.responsable}`));

      const celdaEsperado = document.createElement("td");
      celdaEsperado.appendChild(crearBadge(caso.esperadoTipo, `badge-${caso.esperadoTipo}`));
      fila.appendChild(celdaEsperado);

      const celdaObtenido = document.createElement("td");
      celdaObtenido.appendChild(crearBadge(resultado.tipo, `badge-${resultado.tipo}`));
      fila.appendChild(celdaObtenido);

      const celdaCumple = document.createElement("td");
      celdaCumple.appendChild(crearBadge(validacion.cumple ? "Sí" : "No", validacion.cumple ? "badge-si" : "badge-no"));
      fila.appendChild(celdaCumple);

      fila.appendChild(construirCelda(interpretacion));
      elementos.tablaPruebas.appendChild(fila);
      actualizarMetricas(resultado);
    });

    const primerCaso = casosPrueba[0];
    mostrarSalida(procesarRegistro(primerCaso.entrada), primerCaso.esperadoTipo, { omitirMetricas: true, omitirHistorial: true });
  }

  function limpiar() {
    elementos.dia.value = "";
    elementos.leche.value = "";
    elementos.maiz.value = "";
    elementos.responsable.value = "";
    elementos.salidaSistema.textContent = "Aún no se ha ejecutado ninguna prueba.";
    elementos.salidaSistema.className = "salida salida-info";
    elementos.interpretacion.textContent = "Pendiente por analizar.";
    elementos.validacionObjetivo.textContent = "Pendiente por validar.";
    elementos.tablaPruebas.innerHTML = '<tr><td colspan="6">Sin pruebas ejecutadas.</td></tr>';
    ultimoReportePruebas = [];
    actualizarMetricas(null, true);
  }

  function exportarCSV() {
    const reporte = ultimoReportePruebas.length > 0 ? ultimoReportePruebas : casosPrueba.map((caso) => {
      const resultado = procesarRegistro(caso.entrada);
      const validacion = validarObjetivo(resultado, caso.esperadoTipo);
      return {
        caso: caso.id,
        descripcion: caso.descripcion,
        esperado: caso.esperadoTipo,
        obtenido: resultado.tipo,
        cumple: validacion.cumple,
        interpretacion: interpretarMensaje(resultado)
      };
    });

    descargarArchivo("reporte-casos-salidas-rurales.csv", construirCSV(reporte), "text/csv;charset=utf-8");
  }

  function exportarJSON() {
    const reporte = ultimoReportePruebas.length > 0 ? ultimoReportePruebas : casosPrueba.map((caso) => {
      const resultado = procesarRegistro(caso.entrada);
      const validacion = validarObjetivo(resultado, caso.esperadoTipo);
      return {
        caso: caso.id,
        descripcion: caso.descripcion,
        entrada: caso.entrada,
        esperado: caso.esperadoTipo,
        obtenido: resultado.tipo,
        cumple: validacion.cumple,
        mensaje: resultado.mensaje,
        interpretacion: interpretarMensaje(resultado)
      };
    });

    descargarArchivo("reporte-casos-salidas-rurales.json", JSON.stringify(reporte, null, 2), "application/json;charset=utf-8");
  }

  function limpiarHistorial() {
    guardarHistorial([]);
    renderHistorial();
  }

  elementos.btnValidar.addEventListener("click", validarFormulario);
  elementos.btnCasos.addEventListener("click", ejecutarCasosPrueba);
  elementos.btnLimpiar.addEventListener("click", limpiar);
  elementos.btnExportarCSV.addEventListener("click", exportarCSV);
  elementos.btnExportarJSON.addEventListener("click", exportarJSON);
  elementos.btnLimpiarHistorial.addEventListener("click", limpiarHistorial);

  renderHistorial();
  console.info("Validador de Salidas Rurales iniciado sin errores críticos.");
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", iniciarInterfaz);
}

if (typeof module !== "undefined") {
  module.exports = {
    casosPrueba,
    convertirNumero,
    interpretarMensaje,
    normalizarTipo,
    procesarRegistro,
    validarObjetivo
  };
}
