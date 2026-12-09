const currencyFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("es-CO", {
  maximumFractionDigits: 0,
});

export const formatCurrency = (value: number) => currencyFormatter.format(value);

export const formatCurrencyInput = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits ? `$ ${numberFormatter.format(Number(digits))}` : "";
};

export const parseInteger = (value: string) => {
  const parsed = Number(value.replace(/\D/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export const parseDecimal = (value: string) => {
  const parsed = Number(value.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export const roundToHundreds = (value: number) => Math.round(value / 100) * 100;
