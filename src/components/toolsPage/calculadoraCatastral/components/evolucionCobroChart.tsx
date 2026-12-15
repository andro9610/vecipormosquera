import ApexCharts from "apexcharts";
import { useEffect, useMemo, useRef, useState } from "react";
import { CAR_TARIFA_POR_MIL, FACTOR_ACUERDO_MUNICIPAL } from "../const/calculadoraConst";
import { formatCurrency, formatDecimalInput, parseDecimal } from "../utilities/currencyUtilities";

const CATEGORIAS = ["2026", "2027", "2028", "2029", "2030"];

const IPC_POR_DEFECTO = "5";
const PUNTOS_ADICIONALES_PLENO = 8;
const PUNTOS_ADICIONALES_ACUERDO = 2;
const TARIFA_DOS_POR_MIL = 2;

const GRUPO_GRAFICAS = "evolucionCobro";
const MAXIMO_VALORES_EJE_VERTICAL = 4;
const FACTORES_ESCALA_VERTICAL = [1, 2, 5];
const MAXIMO_EJE_VERTICAL_POR_DEFECTO = 1000;

type SerieConfig = {
  id: string;
  name: string;
  etiquetaCobro: string;
  color: string;
  puntosPorAnio: number | number[];
  data: number[];
};

type EvolucionCobroChartProps = {
  avaluo: number;
  tarifaPorMil: number;
  valorPagado: number;
};

const PUNTOS_ACUERDO_POR_ANIO = [0, PUNTOS_ADICIONALES_ACUERDO, PUNTOS_ADICIONALES_PLENO];

const puntosDelAnio = (puntosPorAnio: number | number[], index: number) =>
  Array.isArray(puntosPorAnio)
    ? (puntosPorAnio[index] ?? puntosPorAnio[puntosPorAnio.length - 1])
    : puntosPorAnio;

const proyectarSerie = (
  valorInicial: number,
  ipc: number,
  puntosPorAnio: number | number[],
  valorPagado: number,
) => {
  let cobro = valorInicial;
  let credito = valorPagado;

  return CATEGORIAS.map((_, index) => {
    if (index > 0) {
      const puntos = puntosDelAnio(puntosPorAnio, index);
      const factorAnual = 1 + ipc / 100 + puntos / 100;
      cobro = Math.round(cobro * factorAnual);
    }

    const restante = Math.max(cobro - credito, 0);
    credito = Math.max(credito - cobro, 0);
    return Math.round(restante);
  });
};

const construirSeries = (avaluo: number, tarifaPorMil: number, valorPagado: number, ipc: number): SerieConfig[] => {
  const cobroPleno = (avaluo * tarifaPorMil) / 1000;
  const car = (avaluo * CAR_TARIFA_POR_MIL) / 1000;
  const basePleno = cobroPleno + car;
  const baseAcuerdo = cobroPleno * FACTOR_ACUERDO_MUNICIPAL + car;
  const baseDosPorMil = (avaluo * TARIFA_DOS_POR_MIL) / 1000 + car;

  return [
    {
      id: "cobroAcuerdo",
      name: "Cobro con acuerdo municipal",
      etiquetaCobro: "Cobro con acuerdo",
      color: "#eab308",
      puntosPorAnio: PUNTOS_ACUERDO_POR_ANIO,
      data: proyectarSerie(baseAcuerdo, ipc, PUNTOS_ACUERDO_POR_ANIO, valorPagado),
    },
    {
      id: "cobroPleno",
      name: "¿Cuanto habria pagado sin acuerdo?",
      etiquetaCobro: "Cobro completo",
      color: "#dc2626",
      puntosPorAnio: PUNTOS_ADICIONALES_PLENO,
      data: proyectarSerie(basePleno, ipc, PUNTOS_ADICIONALES_PLENO, valorPagado),
    },
    {
      id: "cobroDosPorMil",
      name: "¿Y si se hubiese aprobado el 2x1000?",
      etiquetaCobro: "Cobro 2x1000",
      color: "#16a34a",
      puntosPorAnio: PUNTOS_ADICIONALES_PLENO,
      data: proyectarSerie(baseDosPorMil, ipc, PUNTOS_ADICIONALES_PLENO, valorPagado),
    },
  ];
};

const construirEtiquetas = (serie: SerieConfig) =>
  CATEGORIAS.reduce<Record<string, string[]>>((etiquetas, anio, index) => {
    etiquetas[anio] = [
      anio,
      index === 0 ? serie.etiquetaCobro : `IPC + ${puntosDelAnio(serie.puntosPorAnio, index)}`,
    ];
    return etiquetas;
  }, {});

const getCssColor = (name: string, fallback: string) => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
};

const construirPasosEscala = () => {
  const pasos: number[] = [];

  for (let potencia = 0; potencia <= 9; potencia++) {
    for (const factor of FACTORES_ESCALA_VERTICAL) {
      pasos.push(factor * 10 ** potencia);
    }
  }

  return pasos;
};

const calcularEscalaEje = (valorMaximo: number) => {
  if (valorMaximo <= 0) {
    return { maximo: MAXIMO_EJE_VERTICAL_POR_DEFECTO, intervalos: 1 };
  }

  const maximoIntervalos = MAXIMO_VALORES_EJE_VERTICAL - 1;
  const pasos = construirPasosEscala();
  const paso = pasos.find((candidato) => Math.ceil(valorMaximo / candidato) <= maximoIntervalos) ?? pasos[pasos.length - 1];
  const intervalos = Math.max(Math.ceil(valorMaximo / paso), 1);

  return { maximo: paso * intervalos, intervalos };
};

const buildOptions = (serie: SerieConfig): ApexCharts.ApexOptions => {
  const baseContent = getCssColor("--color-base-content", "#1f2937");
  const esTemaOscuro = document.documentElement.getAttribute("data-theme") === "dark";
  const valorMaximo = Math.max(...serie.data, 0);
  const { maximo: maximoEscala, intervalos: intervalosEscala } = calcularEscalaEje(valorMaximo);
  const etiquetas = construirEtiquetas(serie);

  return {
    chart: {
      id: serie.id,
      group: GRUPO_GRAFICAS,
      type: "area",
      height: 160,
      toolbar: { show: false },
      background: "transparent",
      foreColor: baseContent,
      fontFamily: "inherit",
    },
    colors: [serie.color],
    series: [{ name: serie.name, data: serie.data }],
    stroke: { curve: "smooth", width: 2 },
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.05, stops: [0, 90, 100] },
    },
    dataLabels: { enabled: false },
    markers: { size: 0 },
    xaxis: {
      categories: CATEGORIAS,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        trim: true,
        formatter: (value) => etiquetas[String(value)] ?? String(value),
        style: {
          colors: baseContent,
          fontSize: "13px",
          fontWeight: 600,
        },
      },
    },
    yaxis: {
      min: 0,
      max: maximoEscala,
      tickAmount: intervalosEscala,
      labels: {
        formatter: (value: number) => formatCurrency(value),
        style: {
          colors: baseContent,
          fontSize: "14px",
          fontWeight: 600,
        },
      },
    },
    grid: { borderColor: `${baseContent}1a`, strokeDashArray: 4, padding: { right: 28 } },
    legend: { show: false },
    states: { hover: { filter: { type: "none" } } },
    tooltip: {
      enabled: true,
      shared: true,
      intersect: false,
      theme: esTemaOscuro ? "dark" : "light",
      x: { show: true },
      y: { formatter: (value: number) => formatCurrency(value) },
      style: {
        fontSize: "12px",
        fontFamily: "inherit",
      },
    },
  };
};

type GraficaSerieProps = {
  serie: SerieConfig;
  visible: boolean;
  onToggle: () => void;
};

const GraficaSerie: React.FC<GraficaSerieProps> = ({ serie, visible, onToggle }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ApexCharts | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !visible) return;

    const renderChart = () => {
      chartRef.current?.destroy();
      chartRef.current = null;

      const chart = new ApexCharts(container, buildOptions(serie));
      chartRef.current = chart;
      void chart.render();
    };

    renderChart();

    const themeObserver = new MutationObserver(renderChart);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      themeObserver.disconnect();
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [serie, visible]);

  return (
    <div className="space-y-1">
      <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold uppercase tracking-wide text-base-content/70">
        <input type="checkbox" className="checkbox checkbox-sm" checked={visible} onChange={onToggle} />
        <span className="size-2.5 rounded-full" style={{ backgroundColor: serie.color }} />
        <span>{serie.name}</span>
      </label>
      {visible ? (
        <div ref={containerRef} />
      ) : (
        <p className="text-sm text-base-content/50">Gráfica oculta. Marque la casilla para visualizarla.</p>
      )}
    </div>
  );
};

export const EvolucionCobroChart: React.FC<EvolucionCobroChartProps> = ({ avaluo, tarifaPorMil, valorPagado }) => {
  const [ipc, setIpc] = useState(IPC_POR_DEFECTO);
  const [ocultas, setOcultas] = useState<Record<string, boolean>>({
    cobroPleno: true,
    cobroDosPorMil: true,
  });

  const series = useMemo(
    () => construirSeries(avaluo, tarifaPorMil, valorPagado, parseDecimal(ipc)),
    [avaluo, tarifaPorMil, valorPagado, ipc],
  );

  const toggleSerie = (id: string) => {
    setOcultas((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <div className="surface-panel space-y-3 p-5">
      <div>
        <h2 className="text-xl font-semibold md:text-2xl">Evolución del cobro hasta la próxima actualización catastral</h2>
        <p className="text-sm text-base-content/70">Proyección anual con la información calculada y basados en el mismo valor de avaluo hasta la proxima actualización catastral.</p>
         <p className="text-sm text-base-content/70">* El valor tiene en cuenta el concepto de CAR</p>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <span>IPC (%)</span>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className="input input-bordered control-organic input-sm w-24"
          value={ipc}
          onChange={(event) => setIpc(formatDecimalInput(event.target.value))}
        />
      </label>

      <div className="space-y-4">
        {series.map((serie) => (
          <GraficaSerie
            key={serie.id}
            serie={serie}
            visible={!ocultas[serie.id]}
            onToggle={() => toggleSerie(serie.id)}
          />
        ))}
      </div>
    </div>
  );
};
