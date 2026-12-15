import { MaterialIcon } from "../../../../fragments/materialIcon/MaterialIcon";
import type { CalculadoraResultado as CalculadoraResultadoModel, CobroMode } from "../types/calculadoraTypes";
import { formatCurrency } from "../utilities/currencyUtilities";
import { DetalleConceptos } from "./detalleConceptos";
import { ResultadoTotales } from "./resultadoTotales";

type CalculadoraResultadoProps = {
  resultado: CalculadoraResultadoModel;
  mode: CobroMode;
  onModeChange: (esNuevoCobro: boolean) => void;
  incluirAporte: boolean;
  onToggleAporte: (incluir: boolean) => void;
};

const MensajeSaldoAFavor: React.FC<{ saldoAFavor: number }> = ({ saldoAFavor }) => (
  <div className="surface-panel flex flex-col items-center justify-center gap-2 border-success/40 bg-success/10 p-6 text-center">
    <MaterialIcon icon="check_circle" className="text-3xl text-success" />
    <span className="text-xl font-bold uppercase tracking-wide text-success">Estás al día con el pago</span>
    <span className="mt-1 text-4xl font-bold leading-tight text-success">{formatCurrency(saldoAFavor)}</span>
    <span className="text-sm font-semibold uppercase tracking-wide text-base-content/70">Saldo a favor</span>
  </div>
);

const MensajeSinValores: React.FC = () => (
  <p className="text-sm text-base-content/70">
    Ingrese un avalúo catastral y una tarifa por mil mayores que cero para calcular el impuesto.
  </p>
);

export const CalculadoraResultado: React.FC<CalculadoraResultadoProps> = ({
  resultado,
  mode,
  onModeChange,
  incluirAporte,
  onToggleAporte,
}) => (
  <section className="space-y-4 border-t border-base-content/10 pt-5">
    <div className="space-y-3">
      <h2 className="text-xl font-semibold md:text-2xl">Resultado</h2>
      <label className="flex cursor-pointer items-center gap-3 text-base font-semibold uppercase tracking-wide">
        <input
          type="checkbox"
          className="switch switch-primary"
          checked={mode === "nuevo"}
          onChange={(event) => onModeChange(event.target.checked)}
        />
        <span>Aplicar descuento del acuerdo municipal</span>
      </label>
    </div>

    {resultado.tieneValores ? (
      <div className="space-y-4">
        {resultado.estaAlDia ? (
          <MensajeSaldoAFavor saldoAFavor={resultado.saldoAFavor} />
        ) : (
          <ResultadoTotales
            totalConAporte={resultado.totalConAporte}
            totalSinAporte={resultado.totalSinAporte}
            totalTachadoConAporte={resultado.totalTachadoConAporte}
            totalTachadoSinAporte={resultado.totalTachadoSinAporte}
          />
        )}
        <DetalleConceptos conceptos={resultado.conceptos} incluirAporte={incluirAporte} onToggleAporte={onToggleAporte} />
      </div>
    ) : (
      <MensajeSinValores />
    )}
  </section>
);
