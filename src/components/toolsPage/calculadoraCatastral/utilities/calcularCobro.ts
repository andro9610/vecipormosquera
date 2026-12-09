import type {
  CalculadoraResultado,
  CobroMode,
  Concepto,
  EntradaCalculo,
} from "../types/calculadoraTypes";
import { COBRO_STRATEGIES } from "./cobroStrategies";

const construirConceptoPago = (valorPagado: number): Concepto[] =>
  valorPagado > 0
    ? [{ clave: "pagado", etiqueta: "Valor ya pagado", valor: valorPagado, operador: "−" }]
    : [];

export const calcularCobro = (entrada: EntradaCalculo, mode: CobroMode): CalculadoraResultado => {
  const cobroActual = COBRO_STRATEGIES[mode](entrada);
  const cobroAnterior = COBRO_STRATEGIES.anterior(entrada);

  const saldoAFavor = Math.max(entrada.valorPagado - cobroActual.totalConAporte, 0);
  const esCobroNuevo = mode === "nuevo";

  return {
    conceptos: [...cobroActual.conceptos, ...construirConceptoPago(entrada.valorPagado)],
    totalConAporte: Math.max(cobroActual.totalConAporte - entrada.valorPagado, 0),
    totalSinAporte: Math.max(cobroActual.totalSinAporte - entrada.valorPagado, 0),
    totalTachadoConAporte: esCobroNuevo ? cobroAnterior.totalConAporte : undefined,
    totalTachadoSinAporte: esCobroNuevo ? cobroAnterior.totalSinAporte : undefined,
    saldoAFavor,
    estaAlDia: saldoAFavor > 0,
    tieneValores: entrada.avaluo > 0 && entrada.tarifaPorMil > 0,
  };
};
