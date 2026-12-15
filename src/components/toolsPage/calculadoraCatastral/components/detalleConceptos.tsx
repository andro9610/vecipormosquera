import { FaqAccordion } from "../../../../fragments/faqAccordion/faqAccordion";
import { Note } from "../../../../fragments/note/note";
import { TEXTO_APORTE_VOLUNTARIO } from "../const/calculadoraConst";
import type { Concepto } from "../types/calculadoraTypes";
import { formatCurrency } from "../utilities/currencyUtilities";

type DetalleConceptosProps = {
  conceptos: Concepto[];
  incluirAporte: boolean;
  onToggleAporte: (incluir: boolean) => void;
};

export const DetalleConceptos: React.FC<DetalleConceptosProps> = ({ conceptos, incluirAporte, onToggleAporte }) => {
  const tieneAporte = conceptos.some((concepto) => concepto.clave === "aporte");

  return (
    <div className="space-y-3">
      <p className="text-base font-semibold uppercase tracking-wide text-base-content/70">
        ¿Exactamente qué estoy pagando?
      </p>

      <div className="surface-panel divide-y divide-base-content/10 p-5">
        {conceptos.map((concepto) => {
          const esDescuento = concepto.operador === "−";
          const claseColor =
            concepto.valor === 0 ? "text-base-content/50" : esDescuento ? "text-success" : "text-error";
          const signo = concepto.valor === 0 ? "" : esDescuento ? "− " : "+ ";

          return (
            <div key={concepto.clave} className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center gap-2">
                {concepto.clave === "aporte" && (
                  <input
                    type="checkbox"
                    className="checkbox checkbox-sm"
                    checked={incluirAporte}
                    onChange={(event) => onToggleAporte(event.target.checked)}
                  />
                )}
                <span className="text-base font-medium uppercase tracking-wide text-base-content">{concepto.etiqueta}</span>
                {concepto.etiquetaDescuento && (
                  <span className="inline-block rounded-full bg-success px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-success-content">
                    {concepto.etiquetaDescuento}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 flex-wrap items-baseline justify-end gap-2">
                {concepto.valorTachado !== undefined && (
                  <span className="text-sm font-medium text-base-content/45 line-through">
                    {formatCurrency(concepto.valorTachado)}
                  </span>
                )}
                <span className={`text-lg font-bold leading-tight ${claseColor}`}>
                  {signo}
                  {formatCurrency(concepto.valor)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {tieneAporte && (
        <FaqAccordion
          showTitle={false}
          defaultOpen={false}
          items={[
            {
              question: "¿Que es el aporte voluntario?",
              answer: (
                <Note variant="info">
                  <strong className="block text-base">ACUERDO MUNICIPAL 025 DE 2026 - ARTICULO 2</strong>
                  <span className="mt-1 block whitespace-pre-line text-start">{TEXTO_APORTE_VOLUNTARIO}</span>
                </Note>
              ),
            },
          ]}
        />
      )}
    </div>
  );
};
