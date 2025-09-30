class TransactionValidator {
    #validCurrencies = ["USD", "EUR"];
    
    // rules
    #mustBePositive = (record) => {
        if (record.monto > 0) return;
        throw new Error("El monto debe ser positivo.");
    }

    #aboveUsdLimit = (record) => {
        if (record.moneda == "USD" && record.monto > 2000) {
            throw new Error("Monto excede el límite de $2000 para USD.");
        }   
    }

    #validCurrency = (record) => {
        if (this.#validCurrencies.includes(record.moneda)) return;
        throw new Error(`Moneda no aceptada.`);
    }

    //define el orden para aplicar las reglas
    #rulesChain = [
        this.#mustBePositive,
        this.#aboveUsdLimit,
        this.#validCurrency
    ];

    constructor() {

    }

    #validateOne(record) {
        for(const applyRuleOn of this.#rulesChain) {
            try {
                applyRuleOn(record); 
            } catch(error) {
                return {
                    ...record,
                    esValida: false,
                    motivo: error.message
                }
            }
        }
        
        return { ...record, esValida: true };
    }

    validate(records) {
        return records.map(record => this.#validateOne(record));
    }
}

//funcion proxy para usar la clase de validacion
function validarTransacciones(transacciones) {
    const validator = new TransactionValidator();

    return validator.validate(transacciones);    
}

//Valido solo en node (deliberadamente evitamos usar a test framework para este sencillo ejercicio.)
const assert = require('assert');
const test = require('node:test');

//fixtures/datos de prueba
const transaccionesPendientes = [
  { id: 1, monto: 1500, moneda: "USD", fecha: "2024-09-10" },
  { id: 2, monto: 50, moneda: "EUR", fecha: "2024-09-11" },
  { id: 3, monto: 3000, moneda: "USD", fecha: "2024-09-12" }, // Falla por monto
  { id: 4, monto: -200, moneda: "USD", fecha: "2024-09-13" }, // Falla por monto negativo
  { id: 5, monto: 800, moneda: "MXN", fecha: "2024-09-14" }, // Falla por moneda
];

//datos esperados
const expected = [
  { id: 1, monto: 1500, moneda: "USD", fecha: "2024-09-10", esValida: true },
  { id: 2, monto: 50, moneda: "EUR", fecha: "2024-09-11", esValida: true },
  { id: 3, monto: 3000, moneda: "USD", fecha: "2024-09-12", esValida: false, motivo: "Monto excede el límite de $2000 para USD." },
  { id: 4, monto: -200, moneda: "USD", fecha: "2024-09-13", esValida: false, motivo: "El monto debe ser positivo." },
  { id: 5, monto: 800, moneda: "MXN", fecha: "2024-09-14", esValida: false, motivo: "Moneda no aceptada." },
];

test("valida correctamente las transacciones según las reglas", () => {
    assert.deepStrictEqual(validarTransacciones(transaccionesPendientes), expected);
});
//Se agrega adicionalmente los test individuales para cada caso
test("transaccion id=3 debe fallar por monto", () => {
    assert.equal(validarTransacciones([transaccionesPendientes[2]])[0].motivo, "Monto excede el límite de $2000 para USD.");
})

test("transaccion id=4 debe fallar por monto negativo", () => {
    assert.equal(validarTransacciones([transaccionesPendientes[3]])[0].motivo, "El monto debe ser positivo.");
})

test("transaccion id=5 debe fallar por moneda no valida", () => {
    assert.equal(validarTransacciones([transaccionesPendientes[4]])[0].motivo, "Moneda no aceptada.");
})
//Queda fuera de este reto agregar mas tests para casos adicionales que su servidor pueda pensar.