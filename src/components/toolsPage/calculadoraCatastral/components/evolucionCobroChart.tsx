import ApexCharts from "apexcharts";
import { useEffect, useMemo, useRef, useState } from "react";
import { FACTOR_ACUERDO_MUNICIPAL } from "../const/calculadoraConst";
import { formatCurrency, parseDecimal } from "../utilities/currencyUtilities";

const CATEGORIAS = ["2026", "2027", "2028", "2029", "2030"];

const IPC_POR_DEFECTO = "5";
const PUNTOS_ADICIONALES_PLENO = 8;
const PUNTOS_ADICIONALES_ACUERDO = 2;
const TARIFA_DOS_POR_MIL = 2;

type SerieConfig = {
  name: string;
  color: string;
  data: number[];
};

type EvolucionCobroChartProps = {
  avaluo: number;
  tarifaPorMil: number;
};

const PUNTOS_ACUERDO_POR_ANIO = [0, PUNTOS_ADICIONALES_ACUERDO, PUNTOS_ADICIONALES_PLENO];

const proyectarSerie = (valorInicial: number, ipc: number, puntosPorAnio: number | number[]) => {
  return CATEGORIAS.reduce<number[]>((accumulator, _, index) => {
    if (index === 0) {
      accumulator.push(Math.round(valorInicial));
      return accumulator;
    }

    const puntos = Array.isArray(puntosPorAnio)
      ? (puntosPorAnio[index] ?? puntosPorAnio[puntosPorAnio.length - 1])
      : puntosPorAnio;
    const factorAnual = 1 + ipc / 100 + puntos / 100;

    accumulator.push(Math.round(accumulator[index - 1] * factorAnual));
    return accumulator;
  }, []);
};

const construirSeries = (avaluo: number, tarifaPorMil: number, ipc: number): SerieConfig[] => {
  const cobroPleno = (avaluo * tarifaPorMil) / 1000;

  return [
    {
      name: "Cobro pleno",
      color: "#dc2626",
      data: proyectarSerie(cobroPleno, ipc, PUNTOS_ADICIONALES_PLENO),
    },
    {
      name: "Cobro con acuerdo municipal",
      color: "#eab308",
      data: proyectarSerie(cobroPleno * FACTOR_ACUERDO_MUNICIPAL, ipc, PUNTOS_ACUERDO_POR_ANIO),
    },
    {
      name: "Cobro con tarifa 2x1000",
      color: "#16a34a",
      data: proyectarSerie((avaluo * TARIFA_DOS_POR_MIL) / 1000, ipc, PUNTOS_ADICIONALES_PLENO),
    },
  ];
};

const getCssColor = (name: string, fallback: string) => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
};

const PASO_ESCALA_VERTICAL = 200000;

const buildOptions = (series: SerieConfig[]): ApexCharts.ApexOptions => {
  const baseContent = getCssColor("--color-base-content", "#1f2937");
  const esTemaOscuro = document.documentElement.getAttribute("data-theme") === "dark";
  const valorMaximo = Math.max(...series.flatMap((item) => item.data), 0);
  const maximoEscala = Math.max(Math.ceil(valorMaximo / PASO_ESCALA_VERTICAL) * PASO_ESCALA_VERTICAL, PASO_ESCALA_VERTICAL);

  return {
    chart: {
      type: "area",
      height: 320,
      toolbar: { show: false },
      background: "transparent",
      foreColor: baseContent,
      fontFamily: "inherit",
    },
    colors: series.map((item) => item.color),
    series: series.map((item) => ({ name: item.name, data: item.data })),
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
        style: {
          colors: baseContent,
          fontSize: "14px",
          fontWeight: 600,
        },
      },
    },
    yaxis: {
      min: 0,
      max: maximoEscala,
      tickAmount: maximoEscala / PASO_ESCALA_VERTICAL,
      labels: {
        formatter: (value: number) => formatCurrency(value),
        style: {
          colors: baseContent,
          fontSize: "14px",
          fontWeight: 600,
        },
      },
    },
    grid: { borderColor: `${baseContent}1a`, strokeDashArray: 4 },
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

export const EvolucionCobroChart: React.FC<EvolucionCobroChartProps> = ({ avaluo, tarifaPorMil }) => {
  const [ipc, setIpc] = useState(IPC_POR_DEFECTO);
  const [ocultas, setOcultas] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ApexCharts | null>(null);

  const series = useMemo(() => construirSeries(avaluo, tarifaPorMil, parseDecimal(ipc)), [avaluo, tarifaPorMil, ipc]);

  const seriesVisibles = useMemo(() => series.filter((item) => !ocultas[item.name]), [series, ocultas]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderChart = () => {
      chartRef.current?.destroy();
      chartRef.current = null;

      if (seriesVisibles.length === 0) return;

      const chart = new ApexCharts(container, buildOptions(seriesVisibles));
      void chart.render();
      chartRef.current = chart;
    };

    renderChart();

    const observer = new MutationObserver(renderChart);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      observer.disconnect();
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [seriesVisibles]);

  const toggleSerie = (name: string) => {
    setOcultas((current) => ({ ...current, [name]: !current[name] }));
  };

  return (
    <div className="surface-panel space-y-3 p-5">
      <div>
        <h2 className="text-xl font-semibold md:text-2xl">Evolución del cobro hasta la próxima actualización catastral</h2>
        <p className="text-sm text-base-content/70">Proyección anual con la información calculada.</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-2 text-sm font-medium">
          <span>IPC (%)</span>
          <input
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            className="input input-bordered control-organic input-sm w-24"
            value={ipc}
            onChange={(event) => setIpc(event.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-4">
          {series.map((serie) => (
            <label key={serie.name} className="flex cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                className="checkbox checkbox-sm"
                checked={!ocultas[serie.name]}
                onChange={() => toggleSerie(serie.name)}
              />
              <span className="size-2.5 rounded-full" style={{ backgroundColor: serie.color }} />
              <span>{serie.name}</span>
            </label>
          ))}
        </div>
      </div>

      {seriesVisibles.length === 0 ? (
        <p className="text-sm text-base-content/70">Seleccione al menos una gráfica para visualizarla.</p>
      ) : (
        <div ref={containerRef} />
      )}
    </div>
  );
};
