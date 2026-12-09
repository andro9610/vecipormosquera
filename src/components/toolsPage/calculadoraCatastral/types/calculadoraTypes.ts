export type CobroMode = "nuevo" | "anterior";

export type CalculadoraFieldName = "avaluo" | "tarifaPorMil" | "valorPagado";

export type CalculadoraValues = Record<CalculadoraFieldName, string>;

export type OperadorConcepto = "+" | "−";

export type Concepto = {
  clave: string;
  etiqueta: string;
  valor: number;
  valorTachado?: number;
  etiquetaDescuento?: string;
  operador?: OperadorConcepto;
};

export type EntradaCalculo = {
  avaluo: number;
  tarifaPorMil: number;
  valorPagado: number;
};

export type ResultadoCobro = {
  conceptos: Concepto[];
  totalConAporte: number;
  totalSinAporte: number;
};

export type CalculadoraResultado = {
  conceptos: Concepto[];
  totalConAporte: number;
  totalSinAporte: number;
  totalTachadoConAporte?: number;
  totalTachadoSinAporte?: number;
  saldoAFavor: number;
  estaAlDia: boolean;
  tieneValores: boolean;
};
