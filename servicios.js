// importaciones de validaciones
import { validarReglasDeNegocio, esValidoArregloTransacciones } from "./validaciones.js";

// DEFINICIÓN DE CONSTANTES
const MONEDAS_ACEPTADAS = ["USD", "EUR"];
const LIMITE_MONTO_USD = 2000;


export function validarTransacciones(transaccionesPendientes){

    // Se realiza una validación inicial del arreglo de transacciones
    if (!esValidoArregloTransacciones(transaccionesPendientes)) 
        throw new Error("El arreglo de transacciones no es válido.");
    
    // Función para validar cada transacción según las reglas definidas
    // Se usa .map para crear un nuevo arreglo con el estado de validación de cada transacción en base al original 
    const transaccionesValidadas = transaccionesPendientes.map(transaccion => {

        // Se llama a la función que contiene las reglas de negocio para validar la transacción actual.
        const resultadoValidacion = validarReglasDeNegocio(transaccion);

        // Se construye el objeto de resultado para la transacción actual.
        // Se utiliza el spread syntax (...) para copiar todas las propiedades originales.
        return {
                ...transaccion, 
                esValida: resultadoValidacion.esValido,
                // Se añade la propiedad 'motivo' de forma condicional solo si la transacción no es válida.
                // Esto evita tener una propiedad 'motivo: undefined' en las transacciones válidas. 
                ...( !resultadoValidacion.esValido && {motivo : resultadoValidacion.motivo} )
                };
    })

    return transaccionesValidadas;
}

