import { MaterialIcon } from "../../../fragments/materialIcon/MaterialIcon";
import { CalculadoraForm } from "./components/calculadoraForm";
import { CalculadoraResultado } from "./components/calculadoraResultado";
import { EvolucionCobroChart } from "./components/evolucionCobroChart";
import { useCalculadoraCatastral } from "./hooks/useCalculadoraCatastral";

export const CalculadoraCatastral: React.FC = () => {
  const {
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
  } = useCalculadoraCatastral();

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <header className="border-b border-base-content/10 pb-4">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
            <MaterialIcon icon="calculate" opticalSize={30} label="Calculadora de impuesto predial Pradera Gualíques 2026" />
          </span>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold md:text-3xl">CALCULADORA DE IMPUESTO PREDIAL PRADERA GUALÍQUES 2026</h1>
            <p className="text-sm text-base-content/80 md:text-base">
              Estima el impuesto predial de tu predio en Pradera Gualíques para la vigencia 2026 a partir del avalúo
              catastral y la tarifa por mil.
            </p>
          </div>
        </div>
      </header>

      <CalculadoraForm values={values} onChangeField={updateField} onSubmit={calcular} />

      {showResults && (
        <CalculadoraResultado
          resultado={resultado}
          mode={mode}
          onModeChange={cambiarModo}
          incluirAporte={incluirAporte}
          onToggleAporte={setIncluirAporte}
        />
      )}

      {showResults && resultado.tieneValores && (
        <EvolucionCobroChart
          avaluo={entrada.avaluo}
          tarifaPorMil={entrada.tarifaPorMil}
          valorPagado={entrada.valorPagado}
        />
      )}

      <p className="flex items-start gap-1.5 text-xs italic text-base-content/55">
        <span aria-hidden="true">*</span>
        <span>
          Es una estimación orientativa para la vigencia 2026 en Pradera Gualíques y no reemplaza el avalúo catastral
          oficial ni la facturación emitida por la Secretaría de Hacienda. La tarifa se expresa en pesos por cada mil
          pesos del avalúo.
        </span>
      </p>
    </section>
  );
};
