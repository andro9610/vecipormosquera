import { useMemo, useState } from "react";
import { incrementCounter } from "../../../../services/countersService";
import { queryClient } from "../../../../services/queryClient";
import { CALCULADORA_IMPUESTO_COUNTER_NAME, VALORES_INICIALES } from "../const/calculadoraConst";
import type { CalculadoraFieldName, CalculadoraValues, CobroMode } from "../types/calculadoraTypes";
import { calcularCobro } from "../utilities/calcularCobro";
import { formatCurrencyInput, formatDecimalInput, parseDecimal, parseInteger } from "../utilities/currencyUtilities";

export const useCalculadoraCatastral = () => {
  const [values, setValues] = useState<CalculadoraValues>(VALORES_INICIALES);
  const [mode, setMode] = useState<CobroMode>("nuevo");
  const [showResults, setShowResults] = useState(false);
  const [incluirAporte, setIncluirAporte] = useState(true);

  const updateField = (field: CalculadoraFieldName, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: field === "tarifaPorMil" ? formatDecimalInput(value) : formatCurrencyInput(value),
    }));
    setShowResults(false);
  };

  const entrada = useMemo(
    () => ({
      avaluo: parseInteger(values.avaluo),
      tarifaPorMil: parseDecimal(values.tarifaPorMil),
      valorPagado: parseInteger(values.valorPagado),
    }),
    [values],
  );

  const resultado = useMemo(() => calcularCobro(entrada, mode, incluirAporte), [entrada, mode, incluirAporte]);

  const calcular = async () => {
    setShowResults(true);

    try {
      await incrementCounter(CALCULADORA_IMPUESTO_COUNTER_NAME);
      await queryClient.invalidateQueries({ queryKey: ["counter"] });
    } catch (error) {
      console.error("No se pudo actualizar el contador de proyecciones", error);
    }
  };

  const cambiarModo = (esNuevoCobro: boolean) => setMode(esNuevoCobro ? "nuevo" : "anterior");

  return {
    values,
    updateField,
    mode,
    cambiarModo,
    showResults,
    calcular,
    resultado,
    entrada,
    incluirAporte,
    setIncluirAporte,
  };
};
