import type { CalculadoraFieldName, CalculadoraValues } from "../types/calculadoraTypes";

export const CALCULADORA_IMPUESTO_COUNTER_NAME = "CALCULO_IMPUESTO_PRADERA_GUALIQUES";
export const CAR_TARIFA_POR_MIL = 1.5;
export const FACTOR_ACUERDO_MUNICIPAL = 0.34;
export const TASA_DESCUENTO_PRONTO_PAGO = 0;
export const TASA_APORTE_VOLUNTARIO = 0.1;
export const ETIQUETA_DESCUENTO_ACUERDO = "66% de descuento";

export const VALORES_INICIALES: CalculadoraValues = {
  avaluo: "",
  tarifaPorMil: "",
  valorPagado: "",
};

export type CalculadoraFieldConfig = {
  name: CalculadoraFieldName;
  label: string;
  placeholder: string;
  type: "text" | "number";
  inputMode: "numeric" | "decimal";
  fullWidth?: boolean;
};

export const CALCULADORA_FIELDS: CalculadoraFieldConfig[] = [
  {
    name: "avaluo",
    label: "Avalúo catastral",
    placeholder: "Ej: $ 150.000.000",
    type: "text",
    inputMode: "numeric",
  },
  {
    name: "tarifaPorMil",
    label: "Tarifa del impuesto predial (por mil)",
    placeholder: "Ej: 10",
    type: "number",
    inputMode: "decimal",
  },
  {
    name: "valorPagado",
    label: "Valor ya pagado",
    placeholder: "Ej: $ 500.000 (opcional)",
    type: "text",
    inputMode: "numeric",
    fullWidth: true,
  },
];
