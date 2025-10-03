// DEFINICIÓN DE CONSTANTES
const MONEDAS_ACEPTADAS = ["USD", "EUR"];
const LIMITE_MONTO_USD = 2000;

// Función que contiene las reglas de negocio para validar una transacción individual.
export function validarReglasDeNegocio(transaccion){
    // Regla 1: La moneda debe estar dentro de la lista de monedas aceptadas.
    if (!MONEDAS_ACEPTADAS.includes(transaccion.moneda)) {
        return { esValido: false, motivo: "Moneda no aceptada." };
    }

    // Regla 2: Se valida el monto. Debe ser positivo y .
    if (transaccion.monto <= 0) {
        return { esValido: false, motivo: "El monto debe ser positivo." };
    }

    // Regla 3: Se valida que el monto cumpla con el limite de $2,000 en moneda USD.
    if (transaccion.moneda === "USD" && transaccion.monto > LIMITE_MONTO_USD) {
        return { esValido: false, motivo: `Monto excede el límite de $${LIMITE_MONTO_USD} para USD.` };
    }

    // Si pasa todas las validaciones, se devuelve un resultado exitoso.
    return { esValido: true };
}

// Función para validar que el arreglo de transacciones tenga el formato esperado.
export function esValidoArregloTransacciones(transaccionesPendientes){

    // 1. Verificamos que sea un arreglo y que no esté vacío en una sola línea.
    if (!Array.isArray(transaccionesPendientes) || transaccionesPendientes.length === 0) {
        return false;
    }

    // 2. Usamos .every() para asegurarnos de que CADA transacción cumpla con el formato esperado.
    return transaccionesPendientes.every(transaccion => {
        // 3. Verificamos que la transacción sea un objeto real (no null).
        if (typeof transaccion !== 'object' || transaccion === null) {
            return false;
        }

        // 4. Usamos Object.hasOwn() para una validación más segura de las propiedades.
        return (
            Object.hasOwn(transaccion, 'id') &&
            Object.hasOwn(transaccion, 'monto') &&
            Object.hasOwn(transaccion, 'moneda') &&
            Object.hasOwn(transaccion, 'fecha')
        );
    });

}