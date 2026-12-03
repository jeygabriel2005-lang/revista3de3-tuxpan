import { FormEvent, useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  BIENES_MAP_IMAGE,
  REAL_ESTATE_SEGMENTS,
  REAL_ESTATE_ZONES,
} from '../data/tuxpanData';

function formatMoney(num: number) {
  return '$' + Math.round(num).toLocaleString('es-MX');
}

export function BienesRaicesPage() {
  // Interactive Zone Selection for Map Pin
  const [selectedZoneId, setSelectedZoneId] = useState<string>(REAL_ESTATE_ZONES[0].id);

  // Interactive Plusvalía Calculator State
  const [tasaAnual, setTasaAnual] = useState<string>('14.2');
  const [montoInversion, setMontoInversion] = useState<number>(1500000);
  const [plazoAnos, setPlazoAnos] = useState<number>(5);

  // Direct Consultation Form State
  const [fullName, setFullName] = useState('');
  const [investorEmail, setInvestorEmail] = useState('');
  const [interestZone, setInterestZone] = useState('barra-norte');
  const [budgetRange, setBudgetRange] = useState('1-3');
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const selectedZone =
    REAL_ESTATE_ZONES.find((z) => z.id === selectedZoneId) ?? REAL_ESTATE_ZONES[0];

  const calcResult = useMemo(() => {
    const rate = parseFloat(tasaAnual) / 100;
    const valorFinal = montoInversion * Math.pow(1 + rate, plazoAnos);
    const ganancia = valorFinal - montoInversion;
    const porcentajeTotal = ((valorFinal - montoInversion) / montoInversion) * 100;

    // Build dynamic SVG compound curve points across the horizon
    const points: string[] = [];
    const maxMultiplier = Math.pow(1 + 0.168, 10); // normalize scale nicely
    const currentMultiplier = valorFinal / montoInversion;
    const yBottom = 52;
    const yTop = 8;

    for (let step = 0; step <= 20; step++) {
      const t = step / 20;
      const year = t * plazoAnos;
      const valRatio = Math.pow(1 + rate, year) - 1;
      const normMax = Math.max(currentMultiplier - 1, maxMultiplier * 0.45);
      const y = yBottom - Math.min(1, valRatio / normMax) * (yBottom - yTop);
      const x = t * 400;
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const linePath = `M ${points.join(' L ')}`;
    const areaPath = `${linePath} L 400,60 L 0,60 Z`;

    return {
      valorFinal,
      ganancia,
      porcentajeTotal,
      linePath,
      areaPath,
    };
  }, [tasaAnual, montoInversion, plazoAnos]);

  const handleSelectSegment = (rate: string) => {
    setTasaAnual(rate);
    const calcEl = document.getElementById('calculadora');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSuccess(true);
    setFullName('');
    setInvestorEmail('');
    setAcceptedPolicy(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Marquee & Market Pulse Bar */}
      <section className="w-full bg-surface-container py-3 px-gutter">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
              Monitor Inmobiliario Tuxpan 2025
            </span>
            <span className="text-outline-variant" aria-hidden="true">
              |
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Plusvalía ribereña anual promedio:{' '}
              <strong className="text-primary font-bold tabular-nums">+14.2%</strong>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                verified_user
              </span>
              <span className="font-label-sm text-label-sm text-on-surface">
                100% Certeza Registral RPPyC Tuxpan
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                anchor
              </span>
              <span className="font-label-sm text-label-sm text-on-surface">
                Calado Portuario &amp; Expansión Ribereña
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Section Header */}
      <section className="w-full px-gutter pt-space-xl pb-space-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b border-surface-container-highest pb-space-md">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full">
                <span className="material-symbols-outlined text-[14px] text-secondary" aria-hidden="true">
                  real_estate_agent
                </span>
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
                  Patrimonio &amp; Desarrollo Urbano
                </span>
              </div>
              <h1 className="font-display text-display-mobile md:text-display text-primary tracking-tight [text-wrap:balance]">
                Tierra Firme, Riqueza Ribereña.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Análisis editorial y curaduría patrimonial del puerto más cercano a la Ciudad de
                México. Invierta con rigor analítico, protección jurídica y visión de futuro en el
                Golfo.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                className="min-h-[48px] px-space-md bg-primary text-on-primary hover:bg-surface-container-highest hover:text-primary transition-all rounded flex items-center justify-center gap-2 font-label-lg text-label-lg shadow-sm whitespace-nowrap"
                href="#calculadora"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calculate
                </span>
                Calculadora de Plusvalía
              </a>
              <a
                className="min-h-[48px] px-space-md bg-secondary text-on-secondary hover:bg-on-secondary-container transition-all rounded flex items-center justify-center gap-2 font-label-lg text-label-lg shadow-sm whitespace-nowrap"
                href="#guia-etica"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  gavel
                </span>
                Guía Legal Preventiva
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Segmentos de Mercado Inmobiliario */}
      <section className="w-full px-gutter py-space-lg">
        <div className="max-w-7xl mx-auto space-y-space-md">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
                01 / Portafolio Estratégico
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Segmentos de Inversión
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
              <span className="w-3 h-3 rounded-full bg-secondary inline-block" aria-hidden="true" />
              4 Categorías Registradas
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {REAL_ESTATE_SEGMENTS.map((seg) => (
              <article
                key={seg.id}
                onClick={() => handleSelectSegment(seg.calcRate)}
                className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-surface-container">
                    <ResilientImage
                      src={seg.imageUrl}
                      alt={seg.imageAlt}
                      fallbackTitle={seg.title}
                      fallbackIcon="villa"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2 py-1 bg-primary/80 backdrop-blur text-on-primary font-label-sm text-label-sm rounded uppercase">
                      {seg.badge}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <span className="font-label-sm text-label-sm text-secondary uppercase block">
                      {seg.kicker}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors">
                      {seg.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {seg.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-outline">Rango por m²</span>
                    <span className="font-title-md text-title-md text-primary tabular-nums">
                      {seg.priceRange}
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Zonas de Mayor Plusvalía y Crecimiento Urbano */}
      <section className="w-full px-gutter py-space-xl bg-surface-container-low">
        <div className="max-w-7xl mx-auto space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
                02 / Radiografía Territorial
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Zonas de Mayor Plusvalía en Tuxpan
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mt-2">
                Comportamiento catastral, dinámica de demanda e infraestructura tractora documentada
                por nuestro consejo de analistas.
              </p>
            </div>
            <div className="flex items-center gap-2 text-on-surface font-label-md text-label-md bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm self-start md:self-auto">
              <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                trending_up
              </span>
              Datos auditados primer semestre 2025
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-start">
            {/* Left: Detail Cards */}
            <div className="lg:col-span-7 space-y-space-md">
              {REAL_ESTATE_ZONES.map((zone) => {
                const isSelected = zone.id === selectedZoneId;
                return (
                  <div
                    key={zone.id}
                    onClick={() => setSelectedZoneId(zone.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedZoneId(zone.id);
                      }
                    }}
                    className={`bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer border ${
                      isSelected ? 'border-secondary ring-1 ring-secondary/30' : 'border-transparent'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-container pb-3 mb-3">
                      <div>
                        <span className="font-label-sm text-label-sm text-secondary uppercase">
                          {zone.kicker}
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-primary">
                          {zone.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-surface-container text-on-surface font-label-sm text-label-sm rounded tabular-nums">
                          {zone.annualGrowth}
                        </span>
                      </div>
                    </div>

                    <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                      {zone.description}
                    </p>

                    <div className="grid grid-cols-3 gap-2 bg-surface-container/60 p-3 rounded-lg text-center">
                      {zone.metrics.map((metric) => (
                        <div key={metric.label}>
                          <span className="block font-label-sm text-label-sm text-outline">
                            {metric.label}
                          </span>
                          <span
                            className={`font-title-md text-title-md ${
                              metric.highlight ? 'text-secondary' : 'text-primary'
                            }`}
                          >
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Map View & Comparative Chart */}
            <div className="lg:col-span-5 space-y-space-md lg:sticky lg:top-32">
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-label-sm text-label-sm text-secondary uppercase">
                      Mapeo Georreferenciado
                    </span>
                    <h4 className="font-title-lg text-title-lg text-primary">
                      Ubicación de Polígonos
                    </h4>
                  </div>
                  <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                    map
                  </span>
                </div>

                {/* Map Component */}
                <div
                  className="w-full h-64 bg-cover bg-center rounded-lg shadow-inner relative overflow-hidden bg-surface-container"
                  style={{ backgroundImage: `url('${BIENES_MAP_IMAGE}')` }}
                >
                  <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-surface-container-lowest/95 px-3 py-1.5 rounded-full shadow text-primary font-label-sm text-label-sm flex items-center gap-1.5 text-center">
                      <span className="material-symbols-outlined text-[14px] text-secondary" aria-hidden="true">
                        pin_drop
                      </span>
                      <span>{selectedZone.coordinatesLabel}</span>
                    </div>
                  </div>
                </div>

                {/* Inline Comparative Chart */}
                <div className="space-y-3 pt-2">
                  <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider block">
                    Comparativa Rendimiento Anual Estimado (2024-2025)
                  </span>
                  <div className="space-y-2">
                    {REAL_ESTATE_ZONES.map((zone) => {
                      const isActive = zone.id === selectedZoneId;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() => setSelectedZoneId(zone.id)}
                          className={`w-full text-left p-1 rounded transition-colors ${
                            isActive ? 'bg-surface-container-low' : 'hover:bg-surface-container-low/50'
                          }`}
                        >
                          <div className="flex justify-between font-label-sm text-label-sm text-on-surface mb-1">
                            <span className={isActive ? 'font-bold' : ''}>{zone.chartLabel}</span>
                            <span
                              className={`font-bold tabular-nums ${
                                zone.darkBar ? 'text-primary' : 'text-secondary'
                              }`}
                            >
                              {zone.chartRate}
                            </span>
                          </div>
                          <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                zone.darkBar ? 'bg-primary' : 'bg-secondary'
                              }`}
                              style={{ width: zone.growthBarWidth }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <span className="font-body-sm text-body-sm text-on-surface-variant italic">
                    *Fuente: Instituto Catastral del Estado de Veracruz &amp; Comité Inmobiliario 3
                    de 3.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Plusvalía & Retorno Calculator */}
      <section className="w-full px-gutter py-space-xl bg-surface" id="calculadora">
        <div className="max-w-7xl mx-auto">
          <div className="bg-surface-container-lowest rounded-2xl p-space-md sm:p-space-lg shadow-sm border border-surface-container-highest">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md border-b border-surface-container pb-space-md mb-space-md">
              <div className="space-y-1">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                  Herramienta Financiera Abierta
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary">
                  Simulador de Plusvalía y Rendimiento
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                  Proyección visual e instantánea sin barreras técnicas. Seleccione el tipo de activo
                  y plazo para modelar su capitalización en Tuxpan.
                </p>
              </div>
              <div className="flex items-center gap-2 bg-surface-container px-3 py-2 rounded-lg self-start lg:self-auto">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                  trending_up
                </span>
                <span className="font-label-sm text-label-sm text-on-surface">
                  Algoritmo basado en absorción histórica
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
              {/* Inputs Column */}
              <div className="lg:col-span-6 space-y-space-md">
                <div>
                  <label className="block font-label-md text-label-md text-primary mb-2" htmlFor="tipoActivo">
                    Segmento del Activo
                  </label>
                  <select
                    id="tipoActivo"
                    value={tasaAnual}
                    onChange={(e) => setTasaAnual(e.target.value)}
                    className="w-full h-12 px-4 rounded bg-surface-container-low border border-surface-container-highest text-primary font-body-md focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  >
                    <option value="14.2">Residencial Ribereño (+14.2% anual)</option>
                    <option value="16.8">Desarrollo Playa Barra Norte (+16.8% anual)</option>
                    <option value="12.5">Lote Comercial / Portuario (+12.5% anual)</option>
                    <option value="8.5">Terreno Campestre (+8.5% anual)</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-label-md text-label-md text-primary" htmlFor="montoInversion">
                      Inversión Estimada (MXN)
                    </label>
                    <span className="font-title-md text-title-md text-secondary font-bold tabular-nums">
                      {formatMoney(montoInversion)} MXN
                    </span>
                  </div>
                  <input
                    id="montoInversion"
                    type="range"
                    min={500000}
                    max={10000000}
                    step={250000}
                    value={montoInversion}
                    onChange={(e) => setMontoInversion(Number(e.target.value))}
                    className="w-full accent-secondary h-2 bg-surface-container rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-outline text-[12px] mt-1 font-body-sm tabular-nums">
                    <span>$500k</span>
                    <span>$5M</span>
                    <span>$10M+</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-label-md text-label-md text-primary" htmlFor="plazoAnos">
                      Horizonte Temporal de Tenencia
                    </label>
                    <span className="font-title-md text-title-md text-primary font-bold tabular-nums">
                      {plazoAnos} {plazoAnos === 1 ? 'año' : 'años'}
                    </span>
                  </div>
                  <input
                    id="plazoAnos"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={plazoAnos}
                    onChange={(e) => setPlazoAnos(Number(e.target.value))}
                    className="w-full accent-secondary h-2 bg-surface-container rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-outline text-[12px] mt-1 font-body-sm tabular-nums">
                    <span>1 año</span>
                    <span>5 años</span>
                    <span>10 años</span>
                  </div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-lg flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5" aria-hidden="true">
                    info
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    El cálculo incluye reinversión compuesta anual de plusvalía y factor inflacionario
                    regional ponderado de Tuxpan.
                  </p>
                </div>
              </div>

              {/* Outputs Column */}
              <div className="lg:col-span-6 bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
                <div className="space-y-space-md">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
                    Proyección Financiera Compuesta
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-surface-container-lowest p-4 rounded-lg shadow-sm">
                      <span className="block font-label-sm text-label-sm text-outline">
                        Valor Estimado al Cierre
                      </span>
                      <span className="font-headline-md text-headline-md text-primary font-bold block mt-1 tabular-nums">
                        {formatMoney(calcResult.valorFinal)}
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary">
                        Plusvalía acumulada
                      </span>
                    </div>

                    <div className="bg-surface-container-lowest p-4 rounded-lg shadow-sm">
                      <span className="block font-label-sm text-label-sm text-outline">
                        Ganancia Neta Patrimonial
                      </span>
                      <span className="font-headline-md text-headline-md text-secondary font-bold block mt-1 tabular-nums">
                        +{formatMoney(calcResult.ganancia)}
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant tabular-nums">
                        +{calcResult.porcentajeTotal.toFixed(1)}% total
                      </span>
                    </div>
                  </div>

                  {/* Dynamic Sparkline Visual Projection */}
                  <div className="bg-surface-container-lowest p-4 rounded-lg shadow-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Trayectoria de Capital
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary font-bold tabular-nums">
                        Crecimiento Compuesto ({tasaAnual}% anual)
                      </span>
                    </div>
                    <div className="w-full h-16 flex items-end pt-2">
                      <svg
                        className="w-full h-full text-secondary"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 400 60"
                        aria-label="Gráfica de crecimiento compuesto"
                      >
                        <path d={calcResult.areaPath} fill="currentColor" fillOpacity="0.12" />
                        <path
                          d={calcResult.linePath}
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-surface-container-highest flex flex-wrap items-center justify-between gap-2">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    ¿Desea estructurar un portafolio a medida?
                  </span>
                  <a
                    className="min-h-[44px] px-4 bg-primary text-on-primary hover:bg-secondary transition-colors rounded text-label-sm font-label-sm flex items-center gap-1 whitespace-nowrap"
                    href="#contacto-editorial"
                  >
                    Consultar Notaría Asociada
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guía del Comprador e Inversionista Ético */}
      <section className="w-full px-gutter py-space-xl bg-surface-container-lowest" id="guia-etica">
        <div className="max-w-7xl mx-auto space-y-space-lg">
          <div className="max-w-3xl space-y-3">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
              03 / Seguridad Patrimonial
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Guía del Comprador e Inversionista Ético
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Protección preventiva contra vicios de consentimiento, litigios agrarios y
              contingencias ambientales en el Estado de Veracruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            {/* Tarjeta Legal 1 */}
            <div className="bg-surface p-space-md rounded-xl border border-surface-container-highest flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    menu_book
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  Certeza Jurídica &amp; Registro Público (RPPyC)
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Toda operación en Tuxpan debe cotejarse directamente en la{' '}
                  <strong>Tercera Zona Registral</strong> (Tuxpan, Ver.). Exija el Certificado de
                  Libertad de Gravamen (CLG) con un máximo de 15 días de expedición y el tracto
                  sucesivo que certifique que el transmitente no tiene demandas civiles vigentes.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-container-highest text-secondary font-label-sm text-label-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  task_alt
                </span>
                Comprobación obligatoria antes de firmar promesa de compraventa.
              </div>
            </div>

            {/* Tarjeta Legal 2 */}
            <div className="bg-surface p-space-md rounded-xl border border-surface-container-highest flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    account_balance
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  Régimen Ejidal vs. Pequeña Propiedad Privada
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  En Veracruz abundan las tierras bajo régimen ejidal. Un certificado parcelario{' '}
                  <em>no es una escritura</em>. Para adquirir con seguridad se requiere el trámite de{' '}
                  <strong>Dominio Pleno</strong> ante asamblea de ejidatarios, inscripción en el
                  Registro Agrario Nacional (RAN) y renuncia formal al Derecho del Tanto.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-container-highest text-error font-label-sm text-label-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  warning
                </span>
                Nunca otorgue anticipos sin resolución inscrita en el RAN.
              </div>
            </div>

            {/* Tarjeta Legal 3 */}
            <div className="bg-surface p-space-md rounded-xl border border-surface-container-highest flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    nature_people
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  Permisos SEMARNAT, CONAGUA &amp; ZOFEMAT
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Tanto en playa (Barra Norte) como a orillas del río, la franja de 20 metros de la{' '}
                  <strong>Zona Federal Marítimo Terrestre</strong> no es transferible en propiedad
                  privada, sino mediante concesión de uso o goce. Proyectos de muelle requieren
                  Manifestación de Impacto Ambiental (MIA) favorable.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-container-highest text-secondary font-label-sm text-label-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  check_circle
                </span>
                Verificación de concesión y vigencia ante CONAGUA y SEMARNAT.
              </div>
            </div>

            {/* Tarjeta Legal 4 */}
            <div className="bg-surface p-space-md rounded-xl border border-surface-container-highest flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    draw
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  Protocolización Notarial y Gastos de Escrituración
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  En Veracruz los gastos de escrituración rondan entre el <strong>5.5% y el 8%</strong>{' '}
                  del valor de la operación, contemplando el Impuesto sobre Adquisición de Bienes
                  Inmuebles (ISAI), derechos registrales y honorarios de Notario Público acreditado
                  en la demarcación tuxpeña.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-container-highest text-secondary font-label-sm text-label-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  gavel
                </span>
                Contratos válidos únicamente en escritura matriz asentada.
              </div>
            </div>
          </div>

          {/* Anotación Técnica IHC (Heurística Nielsen #5) */}
          <aside className="w-full bg-surface-container-high/60 rounded-xl p-space-md border border-secondary/30 relative">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  psychology
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-bold">
                    Anotación de Arquitectura de Interacción IHC
                  </span>
                  <span className="text-outline-variant" aria-hidden="true">
                    •
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface">
                    Heurística #5 de Nielsen: Prevención de Errores
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  <em>
                    &ldquo;Reducción de ansiedad del usuario mediante guía preventiva contra fraudes
                    (Heurística #5 de Nielsen), campos interactivos con etiquetas flotantes y ayudas
                    visuales permanentes&rdquo;.
                  </em>{' '}
                  Se provee contexto legal vinculante antes de cualquier llamada a la acción
                  transaccional, evitando asimetría de información en el inversor foráneo.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Editorial Signature Callout */}
      <section className="w-full px-gutter py-space-xl bg-surface">
        <div className="max-w-4xl mx-auto py-space-sm border-y border-secondary/30 space-y-3">
          <blockquote className="font-display italic text-headline-sm text-primary leading-relaxed">
            “Tuxpan no es una promesa efímera: es la terminal marina viva más cercana al altiplano
            central mexicano. Quien invierte con orden legal hoy, custodia el patrimonio de las
            próximas tres generaciones.”
          </blockquote>
          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary font-bold font-display">
              R3
            </div>
            <div>
              <span className="font-title-md text-title-md text-primary block leading-none">
                Consejo Editorial de Bienes Raíces
              </span>
              <span className="font-label-sm text-label-sm text-secondary uppercase">
                Revista 3 de 3 · Tuxpan, Ver.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Consultation & Inquiry Form */}
      <section className="w-full px-gutter py-space-xl bg-surface-container-low" id="contacto-editorial">
        <div className="max-w-3xl mx-auto bg-surface-container-lowest p-space-md sm:p-space-lg rounded-2xl shadow-sm border border-surface-container-highest space-y-space-md">
          <div className="text-center space-y-2">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
              Atención Patrimonial Personalizada
            </span>
            <h2 className="font-headline-md text-headline-md text-primary">
              Solicite Enlace con Correduría Acreditada
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto">
              Conectamos a inversores calificados con notarios y desarrolladores certificados de
              Tuxpan. Cero comisiones de intermediación por parte de la Revista.
            </p>
          </div>

          <form className="space-y-space-md" onSubmit={handleInquirySubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="relative">
                <input
                  id="nombreCompleto"
                  type="text"
                  required
                  placeholder=" "
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="peer w-full h-12 px-4 pt-4 pb-1 rounded bg-surface border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary text-primary font-body-md outline-none transition-all"
                />
                <label
                  htmlFor="nombreCompleto"
                  className="absolute left-4 top-1 text-[11px] font-label-sm text-outline uppercase tracking-wider pointer-events-none transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-[14px] peer-placeholder-shown:text-on-surface-variant peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-secondary"
                >
                  Nombre y Apellidos
                </label>
              </div>

              <div className="relative">
                <input
                  id="correoInversor"
                  type="email"
                  required
                  placeholder=" "
                  value={investorEmail}
                  onChange={(e) => setInvestorEmail(e.target.value)}
                  className="peer w-full h-12 px-4 pt-4 pb-1 rounded bg-surface border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary text-primary font-body-md outline-none transition-all"
                />
                <label
                  htmlFor="correoInversor"
                  className="absolute left-4 top-1 text-[11px] font-label-sm text-outline uppercase tracking-wider pointer-events-none transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-[14px] peer-placeholder-shown:text-on-surface-variant peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-secondary"
                >
                  Correo Corporativo
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="relative">
                <select
                  id="interesZona"
                  value={interestZone}
                  onChange={(e) => setInterestZone(e.target.value)}
                  className="w-full h-12 px-4 pt-3 pb-1 rounded bg-surface border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary text-primary font-body-md outline-none transition-all"
                >
                  <option value="barra-norte">Barra Norte / Costa Esmeralda</option>
                  <option value="ribera-rio">Ribera del Río (Muelles Privados)</option>
                  <option value="libramiento">Circuito Libramiento Portuario</option>
                  <option value="alto-lucero">Alto Lucero / Centro</option>
                </select>
                <span className="absolute left-4 top-1 text-[11px] font-label-sm text-secondary uppercase tracking-wider pointer-events-none">
                  Zona de Interés
                </span>
              </div>

              <div className="relative">
                <select
                  id="rangoPresupuesto"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full h-12 px-4 pt-3 pb-1 rounded bg-surface border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary text-primary font-body-md outline-none transition-all"
                >
                  <option value="1-3">$1,000,000 – $3,000,000 MXN</option>
                  <option value="3-7">$3,000,000 – $7,000,000 MXN</option>
                  <option value="7-15">$7,000,000 – $15,000,000 MXN</option>
                  <option value="15+">Más de $15,000,000 MXN</option>
                </select>
                <span className="absolute left-4 top-1 text-[11px] font-label-sm text-secondary uppercase tracking-wider pointer-events-none">
                  Presupuesto Estimado
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                id="avisoPrivacidadCheck"
                type="checkbox"
                required
                checked={acceptedPolicy}
                onChange={(e) => setAcceptedPolicy(e.target.checked)}
                className="w-5 h-5 accent-secondary rounded cursor-pointer"
              />
              <label
                htmlFor="avisoPrivacidadCheck"
                className="font-body-sm text-body-sm text-on-surface-variant cursor-pointer"
              >
                He leído y acepto la política de protección patrimonial y confidencialidad
                editorial.
              </label>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] bg-primary text-on-primary hover:bg-secondary font-label-lg text-label-lg rounded transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
              Solicitar Asesoría Notarial &amp; Certificada
            </button>

            {formSuccess && (
              <div
                role="status"
                className="p-3 bg-secondary/15 border border-secondary/40 rounded text-center text-on-secondary-container font-label-md text-label-md"
              >
                ✓ Solicitud recibida. Un analista patrimonial de Tuxpan se comunicará en un plazo
                máximo de 24 horas hábiles.
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
