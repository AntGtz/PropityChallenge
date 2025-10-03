const transaccionesPendientes = [
  { id: 1, monto: 1500, moneda: "USD", fecha: "2024-09-10" },
  { id: 2, monto: 50, moneda: "EUR", fecha: "2024-09-11" },
  { id: 3, monto: 3000, moneda: "USD", fecha: "2024-09-12" }, //  monto demasiado alto
  { id: 4, monto: -200, moneda: "USD", fecha: "2024-09-13" }, //  monto negativo
  { id: 5, monto: 800, moneda: "MXN", fecha: "2024-09-14" },  //  moneda no permitida
]

function validarTransaccion(transaccion) {
  
  const monedaValida = ["USD", "EUR"].includes(transaccion.moneda) //en caso de que no sea un valor valido manda false
  

  if (transaccion.moneda === "USD" && transaccion.monto >= 2000) {
    return "Monto excede el límite de $2000 para USD."
  }

  if (transaccion.monto <= 0) {//se valida que el monto sea mayor a 0
    return "El monto debe ser positivo."
  }

  if (!monedaValida) {//validacion de moneda 
    return `Moneda no aceptada.`
  }

  return null

}

function validarTransacciones(transacciones) {
  if (!Array.isArray(transacciones)) throw new Error("Debe ser un arreglo")

  transacciones.forEach(transaccion => {
    const error = validarTransaccion(transaccion)
    transaccion.esValida = error === null; // Si error es null devuelve true, en caso de no ser null devuelve false
    if (error) transaccion.motivo = error //Si hay un error agrega la propiedad motivo
  })

}

console.log(transaccionesPendientes)
console.log('--------------------------------')
validarTransacciones(transaccionesPendientes)
console.log(transaccionesPendientes)