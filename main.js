import { validarTransacciones } from "./servicios.js";

// Ejemplo de uso
const transaccionesPendientes = [
    { id: 1, monto: 1500, moneda: "USD", fecha: "2024-09-10" },
    { id: 2, monto: 50, moneda: "EUR", fecha: "2024-09-11" },
    { id: 3, monto: 3000, moneda: "USD", fecha: "2024-09-12" },
    { id: 4, monto: -200, moneda: "USD", fecha: "2024-09-13" },
    { id: 5, monto: 800, moneda: "MXN", fecha: "2024-09-14" }
];

const transaccionesPendientes2 = [
    { id: 1, monto: 1500 },
    { id: 2, monto: 50, moneda: "EUR", fecha: "2024-09-11" },
    { id: 3, monto: 3000, moneda: "USD", fecha: "2024-09-12" },
    { id: 4, monto: -200, moneda: "USD", fecha: "2024-09-13" },
    { id: 5, monto: 800, moneda: "MXN", fecha: "2024-09-14" }
];

const transaccionesValidadas = validarTransacciones(transaccionesPendientes2);
console.log(transaccionesValidadas);