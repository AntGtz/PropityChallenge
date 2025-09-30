# PropityChallenge
Bienvenido


## Objetivo
crear una función en JavaScript que reciba un arreglo de objetos (***transacciones***) y retorne un nuevo arreglo con los mismos objetos, pero con dos propiedades adicionales:

1. ***esValida***: un valor booleano (true o false).
2. ***motivo***: un string que explique por qué no es válida (si aplica).

## Detalles de la Función
Se debe crear una función llamada ***validarTransacciones*** que acepte un solo argumento: ***transacciones***.

##E structura del arreglo de entrada


```
const transaccionesPendientes = [
  { id: 1, monto: 1500, moneda: "USD", fecha: "2024-09-10" },
  { id: 2, monto: 50, moneda: "EUR", fecha: "2024-09-11" },
  { id: 3, monto: 3000, moneda: "USD", fecha: "2024-09-12" }, // Falla por monto
  { id: 4, monto: -200, moneda: "USD", fecha: "2024-09-13" }, // Falla por monto negativo
  { id: 5, monto: 800, moneda: "MXN", fecha: "2024-09-14" }, // Falla por moneda
];
```

## Reglas de Validación

1. Monto Positivo: El ***monto*** debe ser mayor a 0.
2. Límite de Monto (USD): Si la ***moneda*** es "USD", el ***monto*** no puede ser superior a $2000.
3. Moneda Aceptada: La ***moneda*** debe ser "USD" o "EUR".

Si una transacción NO es válida, la propiedad ***motivo*** debe indicar la primera regla que falló.

## Ejemplo de Salida Esperada
```
/* El resultado esperado de llamar a validarTransacciones(transaccionesPendientes) debería ser: */

[
  { id: 1, monto: 1500, moneda: "USD", fecha: "2024-09-10", esValida: true },
  { id: 2, monto: 50, moneda: "EUR", fecha: "2024-09-11", esValida: true },
  { id: 3, monto: 3000, moneda: "USD", fecha: "2024-09-12", esValida: false, motivo: "Monto excede el límite de $2000 para USD." },
  { id: 4, monto: -200, moneda: "USD", fecha: "2024-09-13", esValida: false, motivo: "El monto debe ser positivo." },
  { id: 5, monto: 800, moneda: "MXN", fecha: "2024-09-14", esValida: false, motivo: "Moneda no aceptada." },
];

```

## Bonus Points
 1. Usas git para acceder al repositorio
 2. Buenas practicas de desarrollo (identar, declaración de variables, etc.)
 3. Crear pull request en github
