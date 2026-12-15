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

export const calcularCobro = (
  entrada: EntradaCalculo,
  mode: CobroMode,
  incluirAporte = true,
): CalculadoraResultado => {
  const cobroActual = COBRO_STRATEGIES[mode](entrada);
  const cobroAnterior = COBRO_STRATEGIES.anterior(entrada);

  const conceptosActuales = incluirAporte
    ? cobroActual.conceptos
    : cobroActual.conceptos.map((concepto) =>
        concepto.clave === "aporte"
          ? { ...concepto, valor: 0, valorTachado: undefined, etiquetaDescuento: undefined }
          : concepto,
      );
  const totalConAporte = incluirAporte ? cobroActual.totalConAporte : cobroActual.totalSinAporte;
  const saldoAFavor = Math.max(entrada.valorPagado - totalConAporte, 0);
  const esCobroNuevo = mode === "nuevo";

  return {
    conceptos: [...conceptosActuales, ...construirConceptoPago(entrada.valorPagado)],
    totalConAporte: Math.max(totalConAporte - entrada.valorPagado, 0),
    totalSinAporte: Math.max(cobroActual.totalSinAporte - entrada.valorPagado, 0),
    totalTachadoConAporte: esCobroNuevo
      ? incluirAporte
        ? cobroAnterior.totalConAporte
        : cobroAnterior.totalSinAporte
      : undefined,
    totalTachadoSinAporte: esCobroNuevo ? cobroAnterior.totalSinAporte : undefined,
    saldoAFavor,
    estaAlDia: saldoAFavor > 0,
    tieneValores: entrada.avaluo > 0 && entrada.tarifaPorMil > 0,
  };
};
