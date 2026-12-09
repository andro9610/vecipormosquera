import { formatCurrency } from "../utilities/currencyUtilities";

type TotalCardProps = {
  etiqueta: string;
  valor: number;
  valorTachado?: number;
  resaltar?: boolean;
};

const TotalCard: React.FC<TotalCardProps> = ({ etiqueta, valor, valorTachado, resaltar = false }) => (
  <div className="surface-panel flex flex-col items-center justify-center gap-1 p-5 text-center">
    <div className="flex flex-wrap items-baseline justify-center gap-3">
      <span className={`text-4xl font-bold leading-tight ${resaltar ? "text-error" : "text-base-content"}`}>
        {formatCurrency(valor)}
      </span>
      {valorTachado !== undefined && (
        <span className="text-lg font-medium text-base-content/45 line-through">{formatCurrency(valorTachado)}</span>
      )}
    </div>
    <span className="text-sm font-semibold uppercase tracking-wide text-base-content/70">{etiqueta}</span>
  </div>
);

type ResultadoTotalesProps = {
  totalConAporte: number;
  totalSinAporte: number;
  totalTachadoConAporte?: number;
  totalTachadoSinAporte?: number;
};

export const ResultadoTotales: React.FC<ResultadoTotalesProps> = ({
  totalConAporte,
  totalSinAporte,
  totalTachadoConAporte,
  totalTachadoSinAporte,
}) => (
  <div className="grid gap-4 sm:grid-cols-2">
    <TotalCard
      etiqueta="Total con aporte voluntario"
      valor={totalConAporte}
      valorTachado={totalTachadoConAporte}
    />
    <TotalCard
      etiqueta="Total sin aporte voluntario"
      valor={totalSinAporte}
      valorTachado={totalTachadoSinAporte}
      resaltar={totalSinAporte > 0}
    />
  </div>
);
