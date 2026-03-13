// test/reserva.test.js
import { reservarPuesto } from '../src/reserva.js';

describe('Pruebas de Reserva de Parqueadero [SRP-01]', () => {
    
    test('Debe confirmar la reserva cuando hay disponibilidad', () => {
        const estadoInicial = { puestosDisponibles: 10 };
        const resultado = reservarPuesto(estadoInicial);

        // Validaciones (Expectativas)
        expect(resultado.exito).toBe(true);
        expect(resultado.puestosRestantes).toBe(9);
    });

});