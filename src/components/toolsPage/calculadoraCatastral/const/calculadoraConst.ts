import type { CalculadoraFieldName, CalculadoraValues } from "../types/calculadoraTypes";

export const CALCULADORA_IMPUESTO_COUNTER_NAME = "CALCULO_IMPUESTO_PRADERA_GUALIQUES";
export const CAR_TARIFA_POR_MIL = 1.5;
export const FACTOR_ACUERDO_MUNICIPAL = 0.34;
export const TASA_DESCUENTO_PRONTO_PAGO = 0;
export const TASA_APORTE_VOLUNTARIO = 0.1;
export const ETIQUETA_DESCUENTO_ACUERDO = "66% de descuento";

export const TEXTO_APORTE_VOLUNTARIO = `ARTÍCULO 81. APORTE VOLUNTARIO. Establézcase un aporte adicional al valor del impuesto predial, equivalente al diez por ciento (10 %) sobre el total del mismo. El aporte es de carácter voluntario y los recursos recaudados tendrán la siguiente destinación específica:

· Veinticinco por ciento (25 %) para la Secretaría de Seguridad, orientado a fortalecer la tecnología, infraestructura y estrategias de prevención y convivencia ciudadana.

· Veinticinco por ciento (25 %) para la Secretaría de la Mujer, destinado a programas de equidad de género, atención y prevención de violencias contra las mujeres.

· Veinticinco por ciento (25 %) para el Centro de Protección y Bienestar Animal, para el desarrollo de acciones de atención, rescate, protección y control poblacional de animales en el municipio.

· Veinticinco por ciento (25 %) para la población con discapacidad y sus cuidadores, destinado al fortalecimiento de programas, proyectos y estrategias de inclusión social, atención integral, promoción de la autonomía, participación, garantía de derechos, acceso a ayudas técnicas y reconocimiento, formación y acompañamiento a cuidadores y asistentes personales de personas con discapacidad, en concordancia con la Política Pública Municipal de Discapacidad y la Ley 2297 de 2023.`;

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
