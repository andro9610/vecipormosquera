import {
  CAR_TARIFA_POR_MIL,
  ETIQUETA_DESCUENTO_ACUERDO,
  FACTOR_ACUERDO_MUNICIPAL,
  TASA_APORTE_VOLUNTARIO,
  TASA_DESCUENTO_PRONTO_PAGO,
} from "../const/calculadoraConst";
import type { CobroMode, EntradaCalculo, ResultadoCobro } from "../types/calculadoraTypes";
import { roundToHundreds } from "./currencyUtilities";

export type EstrategiaCobro = (entrada: EntradaCalculo) => ResultadoCobro;

const calcularImpuesto = ({ avaluo, tarifaPorMil }: EntradaCalculo) => (avaluo * tarifaPorMil) / 1000;

const calcularCar = ({ avaluo }: EntradaCalculo) => (avaluo * CAR_TARIFA_POR_MIL) / 1000;

const calcularDescuentoProntoPago = (impuesto: number) =>
  roundToHundreds(impuesto * TASA_DESCUENTO_PRONTO_PAGO);

const construirConceptoCar = (car: number) => ({ clave: "car", etiqueta: "CAR", valor: car, operador: "+" as const });

const construirConceptoDescuento = (descuento: number) => ({
  clave: "descuento",
  etiqueta: "Descuento por pronto pago",
  valor: descuento,
  operador: "−" as const,
});

const estrategiaCobroAnterior: EstrategiaCobro = (entrada) => {
  const impuestoPleno = calcularImpuesto(entrada);
  const car = calcularCar(entrada);
  const descuento = calcularDescuentoProntoPago(impuestoPleno);
  const aporteVoluntario = impuestoPleno * TASA_APORTE_VOLUNTARIO;

  return {
    conceptos: [
      { clave: "impuesto", etiqueta: "Impuesto pleno", valor: impuestoPleno },
      construirConceptoCar(car),
      construirConceptoDescuento(descuento),
      { clave: "aporte", etiqueta: "Aporte voluntario", valor: aporteVoluntario, operador: "+" },
    ],
    totalConAporte: impuestoPleno - descuento + car + aporteVoluntario,
    totalSinAporte: impuestoPleno - descuento + car,
  };
};

const estrategiaCobroNuevo: EstrategiaCobro = (entrada) => {
  const impuestoPleno = calcularImpuesto(entrada);
  const impuestoLogrado = impuestoPleno * FACTOR_ACUERDO_MUNICIPAL;
  const car = calcularCar(entrada);
  const descuento = calcularDescuentoProntoPago(impuestoLogrado);
  const aporteVoluntario = impuestoLogrado * TASA_APORTE_VOLUNTARIO;
  const aporteVoluntarioPleno = impuestoPleno * TASA_APORTE_VOLUNTARIO;

  return {
    conceptos: [
      {
        clave: "impuesto",
        etiqueta: "Impuesto logrado (Acuerdo municipal 032 de 2026)",
        valor: impuestoLogrado,
        valorTachado: impuestoPleno,
        etiquetaDescuento: ETIQUETA_DESCUENTO_ACUERDO,
      },
      construirConceptoCar(car),
      construirConceptoDescuento(descuento),
      {
        clave: "aporte",
        etiqueta: "Aporte voluntario",
        valor: aporteVoluntario,
        valorTachado: aporteVoluntarioPleno,
        etiquetaDescuento: ETIQUETA_DESCUENTO_ACUERDO,
        operador: "+",
      },
    ],
    totalConAporte: impuestoLogrado - descuento + car + aporteVoluntario,
    totalSinAporte: impuestoLogrado - descuento + car,
  };
};

export const COBRO_STRATEGIES: Record<CobroMode, EstrategiaCobro> = {
  nuevo: estrategiaCobroNuevo,
  anterior: estrategiaCobroAnterior,
};
