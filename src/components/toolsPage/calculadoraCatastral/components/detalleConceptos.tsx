import { Fragment } from "react";
import type { Concepto } from "../types/calculadoraTypes";
import { formatCurrency } from "../utilities/currencyUtilities";

type DetalleConceptosProps = {
  conceptos: Concepto[];
};

export const DetalleConceptos: React.FC<DetalleConceptosProps> = ({ conceptos }) => (
  <div className="space-y-3">
    <p className="text-base font-semibold uppercase tracking-wide text-base-content/70">
      ¿Exactamente qué estoy pagando?
    </p>
    <div className="surface-panel flex flex-wrap items-stretch gap-3 p-5">
      {conceptos.map((concepto) => (
        <Fragment key={concepto.clave}>
          {concepto.operador && (
            <span className="self-center text-4xl font-light text-base-content/50">{concepto.operador}</span>
          )}
          <div className="min-w-40 flex-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-xl font-bold leading-tight text-base-content">{formatCurrency(concepto.valor)}</span>
              {concepto.valorTachado !== undefined && (
                <span className="text-sm font-medium text-base-content/45 line-through">
                  {formatCurrency(concepto.valorTachado)}
                </span>
              )}
            </div>
            <span className="mt-1 block text-sm font-medium uppercase leading-snug tracking-wide text-base-content/70">
              {concepto.etiqueta}
            </span>
            {concepto.etiquetaDescuento && (
              <span className="mt-2 inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-content">
                {concepto.etiquetaDescuento}
              </span>
            )}
          </div>
        </Fragment>
      ))}
    </div>
  </div>
);
