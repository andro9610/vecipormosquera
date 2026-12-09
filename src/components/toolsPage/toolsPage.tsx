import { Link } from "react-router-dom";
import { MaterialIcon } from "../../fragments/materialIcon/MaterialIcon";
import { FaqAccordion } from "../../fragments/faqAccordion/faqAccordion";
import { useCounters } from "../../hooks/useCounters";
import { CALCULADORA_IMPUESTO_COUNTER_NAME } from "./calculadoraCatastral/const/calculadoraConst";
import { CollapsibleSection } from "./components/collapsibleSection";

type SelectionOption = {
  title: string;
  description: string;
  path: string;
  icon: string;
  actionText?: string;
  counterName: string;
};

type ToolOption = {
  title: string;
  description: string;
  path: string;
  icon: string;
  counterName: string;
};

type Question = {
  question: string;
  answer: string;
};

const PRE_ACUERDO_SUFFIX = "_pre_acuerdo";

const formOptions: SelectionOption[] = [
  {
    title: "SOLICITUD DE EXPEDICION DE IMPUESTO PREDIAL",
    description: "En caso de que no hayan expedido su recibo del impuesto predial se debe registrar una solicitud formal",
    path: "solicitudExpedicionPredial",
    icon: "receipt_long",
    counterName: "SOLICITUD_EXPEDICION_PREDIAL",
  },
  {
    title: "SOLICITUD DE REVISIÓN DE AVALUO CATASTRAL",
    description: "En caso de presentar alguna inconsistencia en relación al avaluo catastral o información del predio.",
    path: "solicitudRevisionCatastral",
    icon: "map_search",
    counterName: "SOLICITUD_REVISION",
  },
  {
    title: "RECURSO DE RECONSIDERACIÓN DE IMPUESTO PREDIAL",
    description: "En caso de que exista alguna anomalia en la facturación del impuesto predial, descuentos, conceptos y plazos de pago.",
    path: "solicitudReconsideracionPredial",
    icon: "autorenew",
    counterName: "RECURSO_RECONSIDERACION",
  },
];

const toolOptions: ToolOption[] = [
  {
    title: "CALCULADORA DE IMPUESTO PREDIAL PRADERA GUALÍQUES 2026",
    description: "Calcula el avaluo catastral y estima el impuesto predial de tu predio en Pradera Gualíques para 2026.",
    path: "calculadoraCatastral",
    icon: "calculate",
    counterName: CALCULADORA_IMPUESTO_COUNTER_NAME,
  },
];

const questions: Question[] = [
  {
    question: "¿Debo pagar mi impuesto predial para presentar mi recurso de reconsideración?", 
    answer: "No, Recuerda que el recurso tiene efecto suspensivo. Sin embargo se recomienda realizar el pago si tienes los medios para hacerlo"
  },
  {
    question: "Ya presente mi recurso de reconsideración ¿Cuanto se pueden demorar en responder?",
    answer: "De acuerdo con lo establecido en el Estatuto Tributario de Mosquera (Acuerdo 28 de 2020) y en concordancia con el Estatuto Tributario Nacional (Artículo 732), la administración tributaria municipal dispone de un término máximo de un (1) año para resolver el recurso de reconsideración y notificar la correspondiente decisión, contado a partir de la fecha de su presentación en debida forma."
  },
  {
    question: "Si presente mi recurso de reconsideración y no me resuelven este año ¿El siguiente me cobran ambos montos?",
    answer: "durante el tiempo en que transcurra la resolución del recurso, el cobro coactivo del acto administrativo impugnado queda suspendido."
  },
  {
    question: "Presente mi recurso de reconsideración, ¿y si no me contestan?",
    answer: "si la Secretaría de Hacienda municipal no notifica la resolución dentro del plazo legal fijado, opera la figura jurídica del silencio administrativo positivo. Esto implica que el recurso se entenderá resuelto a favor del contribuyente, debiendo la administración declarar de oficio o a petición de parte la efectividad de dicha figura y la invalidez del acto recurrido."
  }
]

export const ToolsPage = () => {
  const counterNames = [
    ...formOptions.flatMap((option) => [option.counterName, `${option.counterName}${PRE_ACUERDO_SUFFIX}`]),
    ...toolOptions.map((option) => option.counterName),
  ];
  const { counters } = useCounters(counterNames);

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <h1 className="text-2xl font-semibold md:text-3xl">AVALUO CATASTRAL E IMPUESTO PREDIAL</h1>
      <p className="mt-2 text-sm text-base-content/80 md:text-base">
        Consulte las herramientas disponibles o diligencie los formularios de solicitud.
      </p>

      <CollapsibleSection title="Herramientas" icon="handyman">
        <div className="grid gap-4 md:grid-cols-3">
          {toolOptions.map((tool) => (
            <Link
              key={tool.path}
              to={tool.path}
              className="surface-panel group grid h-full grid-cols-[auto_1fr] grid-rows-[1fr_auto] gap-x-3 gap-y-4 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45">
              <span className="material-symbols-outlined self-start text-3xl text-primary transition-transform duration-200 group-hover:scale-110">
                {tool.icon}
              </span>
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold leading-tight md:text-xl">{tool.title}</h3>
                <p className="mt-2 text-sm text-base-content/80 md:text-base">{tool.description}</p>
              </div>
              <div className="col-start-2 space-y-3">
                <span className="btn btn-primary btn-sm w-full justify-between gap-1 font-medium normal-case sm:w-auto sm:justify-center py-5">
                  Abrir herramienta
                  <MaterialIcon icon="chevron_right" className="text-base" />
                </span>
                <div className="border-l-2 border-primary/30 pl-3">
                  <span className="text-xs uppercase tracking-wide text-base-content/60">Uso de la herramienta</span>
                  <span className="mt-1 block text-2xl font-bold leading-none text-primary">
                    {counters[tool.counterName] ?? 0}
                  </span>
                  <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wide text-primary">
                    Proyecciones generadas
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Formularios" icon="description">
        <p className="text-sm text-base-content/80 md:text-base">
          Seleccione una opción y presione "Diligenciar formulario" para iniciar el diligenciamiento.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {formOptions.map((option) => (
            <Link
              key={option.path}
              to={option.path}
              className="surface-panel group grid h-full grid-cols-[auto_1fr] grid-rows-[1fr_auto] gap-x-3 gap-y-4 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45">
              <span className="material-symbols-outlined self-start text-3xl text-primary transition-transform duration-200 group-hover:scale-110">
                {option.icon}
              </span>
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold leading-tight md:text-xl">{option.title}</h3>
                <p className="mt-2 text-sm text-base-content/80 md:text-base">{option.description}</p>
              </div>
              <div className="col-start-2 space-y-3">
                <span className="btn btn-primary btn-sm w-full justify-between gap-1 font-medium normal-case sm:w-auto sm:justify-center py-5">
                  {option.actionText ?? "Diligenciar formulario"}
                  <MaterialIcon icon="chevron_right" className="text-base" />
                </span>
                <div className="border-l-2 border-primary/30 pl-3">
                  <span className="text-xs uppercase tracking-wide text-base-content/60">Documentos generados</span>
                  <div className="mt-1 flex items-baseline gap-4">
                    <div>
                      <span className="block text-lg font-semibold leading-none text-base-content/45">
                        {counters[`${option.counterName}${PRE_ACUERDO_SUFFIX}`] ?? 0}
                      </span>
                      <span className="text-[11px] uppercase tracking-wide text-base-content/45">Antes</span>
                    </div>
                    <div>
                      <span className="block text-2xl font-bold leading-none text-primary">
                        {counters[option.counterName] ?? 0}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">Después</span>
                    </div>
                  </div>
                  <span className="mt-1 block text-[11px] uppercase tracking-wide text-base-content/45">
                    Del acuerdo municipal
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <p className="flex items-start gap-1.5 text-xs italic text-base-content/55">
          <span aria-hidden="true">*</span>
          <span>
            Los contadores muestran documentos generados antes y después del acuerdo municipal; no equivalen a
            solicitudes radicadas.
          </span>
        </p>
      </CollapsibleSection>

      <CollapsibleSection title="Preguntas frecuentes" icon="help">
        <FaqAccordion items={questions} showTitle={false} />
      </CollapsibleSection>
    </section>
  );
};
