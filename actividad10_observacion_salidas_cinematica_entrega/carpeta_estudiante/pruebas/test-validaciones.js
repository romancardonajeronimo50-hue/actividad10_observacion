const assert = require("node:assert/strict");
const {
  casosPrueba,
  convertirNumero,
  interpretarMensaje,
  procesarRegistro,
  validarObjetivo
} = require("../js/app.js");

assert.equal(convertirNumero("10"), 10);
assert.equal(convertirNumero("10,5"), 10.5);
assert.ok(Number.isNaN(convertirNumero("abc")));

for (const caso of casosPrueba) {
  const resultado = procesarRegistro(caso.entrada);
  const validacion = validarObjetivo(resultado, caso.esperadoTipo);

  assert.equal(
    resultado.tipo,
    caso.esperadoTipo,
    `Caso ${caso.id} falló: se esperaba ${caso.esperadoTipo}, pero se obtuvo ${resultado.tipo}`
  );

  assert.equal(validacion.cumple, true, `Caso ${caso.id} no cumple el objetivo.`);
  assert.ok(resultado.mensaje.length > 20, `Caso ${caso.id} tiene un mensaje demasiado corto.`);
  assert.ok(interpretarMensaje(resultado).length > 20, `Caso ${caso.id} no tiene interpretación clara.`);
}

console.log("Todas las pruebas del validador pasaron correctamente.");
