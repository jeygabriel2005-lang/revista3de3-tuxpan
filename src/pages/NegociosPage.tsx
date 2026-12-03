import { FormEvent, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { INVESTMENT_OPPORTUNITIES, NEGOCIOS_TERMINAL_IMAGE } from '../data/tuxpanData';
import { InvestmentFilter, InvestmentOpportunity } from '../types/editorial';

export function NegociosPage() {
  const [sectorFilter, setSectorFilter] = useState<InvestmentFilter>('all');

  // Form state for Ventanilla de Enlace Económico
  const [repName, setRepName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [interestSector, setInterestSector] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const filteredOpportunities =
    sectorFilter === 'all'
      ? INVESTMENT_OPPORTUNITIES
      : INVESTMENT_OPPORTUNITIES.filter((opp) => opp.sectorFilter === sectorFilter);

  const handleSelectOpportunity = (opp: InvestmentOpportunity) => {
    setInterestSector(opp.sectorValue);
    setMessage(
      `Solicitud de expediente técnico e incentivos fiscales para: ${opp.title} (${opp.ticketValue}).`
    );
    setSubmittedNotice(null);
    const formEl = document.getElementById('ventanilla-economica');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedNotice(
      `Un comisionado de vinculación de la Dirección de Desarrollo Económico de Tuxpan se comunicará con ${repName || 'su equipo'} en un plazo máximo de 24 horas hábiles.`
    );
    setRepName('');
    setCompany('');
    setEmail('');
    setInterestSector('');
    setMessage('');
    setPrivacyAccepted(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Accessibility & Executive Summary Notice (IHC Compliance Announcement) */}
      <section aria-label="Aviso de accesibilidad e IHC" className="w-full bg-surface-container-high py-space-xs px-gutter">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
          <div className="flex items-center gap-space-xs">
            <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[16px]">
              verified_user
            </span>
            <span>
              <strong>Anotación IHC:</strong> Jerarquía visual rigurosa (Gestalt), datos
              acompañados de etiquetas textuales y no solo gráficos (accesibilidad para baja visión
              y lectores de pantalla), controles optimizados para lectura rápida de tomadores de
              decisiones.
            </span>
          </div>
          <div className="flex items-center gap-space-sm self-end md:self-auto shrink-0">
            <span className="inline-block w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
            <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">
              Actualización Trimestral Q1-2025
            </span>
          </div>
        </div>
      </section>

      {/* Dossier Headline & Executive Brief Section */}
      <section aria-labelledby="seccion-negocios-title" className="w-full bg-surface py-space-xl px-gutter">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
          <div className="max-w-3xl space-y-space-xs">
            <div className="flex items-center gap-space-xs">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                Dossier Económico &amp; Proyecciones
              </span>
              <span aria-hidden="true" className="text-outline-variant">
                |
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Huasteca Baja y Golfo Centro
              </span>
            </div>
            <h1
              className="font-display text-display-mobile md:text-display text-primary uppercase tracking-tight [text-wrap:balance]"
              id="seccion-negocios-title"
            >
              Ecosistema Empresarial Tuxpan
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Análisis de competitividad logística, energía de transición, infraestructura aduanal
              profunda y atracción patrimonial del puerto más cercano a la zona metropolitana del
              Valle de México.
            </p>
          </div>

          {/* Quick Executive Action Toolbar */}
          <div className="flex flex-wrap items-center gap-space-sm pb-space-xs no-print">
            <button
              aria-label="Exportar dossier ejecutivo en formato PDF"
              className="min-h-[48px] px-space-md bg-surface-container-highest hover:bg-surface-variant text-on-surface font-label-lg text-label-lg rounded flex items-center gap-space-xs shadow-sm transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary whitespace-nowrap"
              onClick={() => window.print()}
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                picture_as_pdf
              </span>
              <span>Dossier PDF</span>
            </button>
            <a
              className="min-h-[48px] px-space-md bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg rounded flex items-center gap-space-xs shadow-sm transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary whitespace-nowrap"
              href="#oportunidades-inversion"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                trending_up
              </span>
              <span>Cartera de Inversión</span>
            </a>
          </div>
        </div>
      </section>

      {/* Panel 1: Key Regional Statistics & Infrastructure Metrics */}
      <section aria-labelledby="indicadores-clave-title" className="w-full bg-surface-container-low py-space-xl px-gutter">
        <div className="max-w-7xl mx-auto space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-xs">
            <div>
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
                Macrométricas Territoriales
              </span>
              <h2 className="font-headline-md text-headline-md text-primary" id="indicadores-clave-title">
                Indicadores Clave Norte de Veracruz
              </h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
              Consolidación de la posición geoestratégica marítima a solo 281 km de la Ciudad de
              México con calado de navegación de 37 a 40 pies.
            </p>
          </div>

          {/* Bento Grid for 4 Core Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {/* Card 1 */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div className="space-y-space-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">
                    Movimiento Portuario
                  </span>
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[22px]">
                    sailing
                  </span>
                </div>
                <div className="pt-space-xs">
                  <span className="font-headline-lg text-headline-lg text-primary block leading-none font-bold tabular-nums">
                    14.8M
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Toneladas métricas anuales operadas
                  </span>
                </div>
              </div>
              <div className="pt-space-md mt-space-md bg-surface-container-low p-space-xs rounded">
                <div className="flex items-center justify-between text-on-surface font-label-sm text-label-sm">
                  <span>Capacidad TEUs:</span>
                  <strong className="font-bold tabular-nums">710,000 TEU / año</strong>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1">
                  <span>Eficiencia de despacho:</span>
                  <span className="text-secondary font-bold tabular-nums">+18.4% vs 2023</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div className="space-y-space-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">
                    Conectividad Vial
                  </span>
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[22px]">
                    alt_route
                  </span>
                </div>
                <div className="pt-space-xs">
                  <span className="font-headline-lg text-headline-lg text-primary block leading-none font-bold tabular-nums">
                    2h 45m
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Tiempo de tránsito Tuxpan - CDMX
                  </span>
                </div>
              </div>
              <div className="pt-space-md mt-space-md bg-surface-container-low p-space-xs rounded">
                <div className="flex items-center justify-between text-on-surface font-label-sm text-label-sm">
                  <span>Corredor Tampico-Tuxpan:</span>
                  <strong className="font-bold tabular-nums">180 km Modernizados</strong>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1">
                  <span>Ahorro flete terrestre:</span>
                  <span className="text-secondary font-bold tabular-nums">-22% costo logístico</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div className="space-y-space-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">
                    Potencia Energética
                  </span>
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[22px]">
                    bolt
                  </span>
                </div>
                <div className="pt-space-xs">
                  <span className="font-headline-lg text-headline-lg text-primary block leading-none font-bold tabular-nums">
                    2,100 MW
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Capacidad ciclo combinado &amp; gas
                  </span>
                </div>
              </div>
              <div className="pt-space-md mt-space-md bg-surface-container-low p-space-xs rounded">
                <div className="flex items-center justify-between text-on-surface font-label-sm text-label-sm">
                  <span>Ducto Marino Sur Texas:</span>
                  <strong className="font-bold tabular-nums">2,600 MMCFD</strong>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1">
                  <span>Suministro industrial:</span>
                  <span className="text-secondary font-bold">Reserva continua garantizada</span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div className="space-y-space-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">
                    Agroindustria Huasteca
                  </span>
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[22px]">
                    agriculture
                  </span>
                </div>
                <div className="pt-space-xs">
                  <span className="font-headline-lg text-headline-lg text-primary block leading-none font-bold tabular-nums">
                    1.25M Ton
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Cítricos y derivados exportables/año
                  </span>
                </div>
              </div>
              <div className="pt-space-md mt-space-md bg-surface-container-low p-space-xs rounded">
                <div className="flex items-center justify-between text-on-surface font-label-sm text-label-sm">
                  <span>Hato bovino certificado:</span>
                  <strong className="font-bold tabular-nums">450k Cabezas</strong>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1">
                  <span>Destino principal:</span>
                  <span className="text-secondary font-bold">EE.UU., UE y Mercado Central</span>
                </div>
              </div>
            </div>
          </div>

          {/* Supplementary Visual Infographic / Logistic Flow Strip */}
          <div className="bg-surface-container p-space-md rounded-lg flex flex-col lg:flex-row items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  hub
                </span>
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  Interconexión Multimodal Golfo de México
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Tuxpan opera como el nodo costero con menor costo por tonelada-kilómetro hacia la
                  zona industrial del centro del país.
                </p>
              </div>
            </div>

            <div
              aria-label="Comparativa de distancia portuaria a CDMX"
              className="w-full lg:w-96 flex flex-col gap-space-xs"
              role="region"
            >
              <div className="flex justify-between font-label-sm text-label-sm text-on-surface">
                <span className="tabular-nums">Tuxpan (281 km)</span>
                <span className="font-bold text-secondary">Ruta Óptima (100%)</span>
              </div>
              <div
                aria-label="Eficiencia Tuxpan"
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={100}
                className="w-full bg-surface-container-highest h-3 rounded-full overflow-hidden"
                role="progressbar"
              >
                <div className="bg-secondary h-full rounded-full w-full" />
              </div>

              <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span className="tabular-nums">Veracruz Puerto (425 km)</span>
                <span className="tabular-nums">+51% Distancia</span>
              </div>
              <div
                aria-label="Distancia comparada Veracruz"
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={66}
                className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                role="progressbar"
              >
                <div className="bg-outline-variant h-full rounded-full w-2/3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 2: Strategic Sectors */}
      <section aria-labelledby="sectores-estrategicos-title" className="w-full bg-surface py-space-2xl px-gutter">
        <div className="max-w-7xl mx-auto space-y-space-xl">
          <div className="max-w-2xl space-y-space-xs">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
              Análisis Sectorial Detallado
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary" id="sectores-estrategicos-title">
              Pilares de la Economía Regional
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Evaluación trimestral de los cuatro sectores clave que concentran el 82% del valor
              agregado bruto del municipio de Tuxpan y su área de influencia en el norte
              veracruzano.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {/* Sector 1 */}
            <article
              aria-labelledby="sector-portuario-h"
              className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                  <div>
                    <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider block">
                      Sector Clave 01
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary" id="sector-portuario-h">
                      Portuario, Logística &amp; Aduanas
                    </h3>
                  </div>
                  <span className="p-space-xs rounded bg-surface-container text-primary">
                    <span aria-hidden="true" className="material-symbols-outlined text-[24px]">
                      anchor
                    </span>
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                  La terminal de contenedores Tuxpan Port Terminal (TPT) integra inspecciones de
                  rayos gamma no intrusivas, conexión ferroviaria proyectada y capacidad para buques
                  de 9,000 TEUs con servicio directo a la Costa Este de los EE.UU. y Europa.
                </p>
                <div className="space-y-space-sm bg-surface-container-low p-space-md rounded-lg">
                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Ocupación de Patios Fiscales</span>
                      <span className="font-bold text-primary tabular-nums">
                        68% <span className="text-on-surface-variant font-normal">(Margen de expansión libre)</span>
                      </span>
                    </div>
                    <div
                      aria-label="Ocupación de Patios Fiscales 68 por ciento"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={68}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-secondary h-full rounded-full w-[68%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Tiempo Promedio Aduanal</span>
                      <span className="font-bold text-primary tabular-nums">
                        14.2 Horas <span className="text-secondary font-normal">(Top nacional)</span>
                      </span>
                    </div>
                    <div
                      aria-label="Desempeño tiempo de desaduanamiento 85 puntos de 100"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={85}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-primary h-full rounded-full w-[85%]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-space-lg pt-space-sm flex items-center justify-between text-label-md font-label-md">
                <span className="text-on-surface-variant">
                  Inversión acumulada: <strong className="tabular-nums">$550M USD</strong>
                </span>
                <span className="inline-flex items-center text-secondary font-bold">
                  Grado de Madurez: Alto
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px] ml-1">
                    check_circle
                  </span>
                </span>
              </div>
            </article>

            {/* Sector 2 */}
            <article
              aria-labelledby="sector-energia-h"
              className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                  <div>
                    <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider block">
                      Sector Clave 02
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary" id="sector-energia-h">
                      Energía, Gasoductos &amp; Almacenamiento
                    </h3>
                  </div>
                  <span className="p-space-xs rounded bg-surface-container text-primary">
                    <span aria-hidden="true" className="material-symbols-outlined text-[24px]">
                      local_fire_department
                    </span>
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                  Punto neurálgico de recepción del gasoducto marino Texas-Tuxpan. Alberga terminales
                  de almacenamiento de hidrocarburos limpios y plantas termoeléctricas que aportan
                  más del 12% del consumo energético del centro de la República.
                </p>
                <div className="space-y-space-sm bg-surface-container-low p-space-md rounded-lg">
                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Capacidad de Almacenamiento Petrolíferos</span>
                      <span className="font-bold text-primary tabular-nums">
                        4.2M Barriles <span className="text-on-surface-variant font-normal">(84% en servicio)</span>
                      </span>
                    </div>
                    <div
                      aria-label="Capacidad instalada en almacenamiento 84 por ciento"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={84}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-secondary h-full rounded-full w-[84%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Disponibilidad Industrial de Gas Natural</span>
                      <span className="font-bold text-primary tabular-nums">99.9% Fiabilidad</span>
                    </div>
                    <div
                      aria-label="Fiabilidad del suministro de gas 99.9 por ciento"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={99}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-primary h-full rounded-full w-[99%]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-space-lg pt-space-sm flex items-center justify-between text-label-md font-label-md">
                <span className="text-on-surface-variant">
                  Proyectos en curso: <strong className="tabular-nums">$1,200M USD</strong>
                </span>
                <span className="inline-flex items-center text-secondary font-bold">
                  Sector Estratégico Federal
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px] ml-1">
                    security
                  </span>
                </span>
              </div>
            </article>

            {/* Sector 3 */}
            <article
              aria-labelledby="sector-agro-h"
              className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                  <div>
                    <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider block">
                      Sector Clave 03
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary" id="sector-agro-h">
                      Agroindustria &amp; Cadena de Frío
                    </h3>
                  </div>
                  <span className="p-space-xs rounded bg-surface-container text-primary">
                    <span aria-hidden="true" className="material-symbols-outlined text-[24px]">
                      psychiatry
                    </span>
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                  Zona de confluencia citrícola mundial (Álamo-Tuxpan) para naranja valencia,
                  mandarina y limón persa, junto a una pujante industria cárnica con certificación
                  TIF apta para exportación a mercados asiáticos y norteamericanos.
                </p>
                <div className="space-y-space-sm bg-surface-container-low p-space-md rounded-lg">
                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Procesamiento de Jugos Concentrados</span>
                      <span className="font-bold text-primary tabular-nums">76% Destino Exterior</span>
                    </div>
                    <div
                      aria-label="Porcentaje de exportación de jugos concentrados 76 por ciento"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={76}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-secondary h-full rounded-full w-[76%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Infraestructura de Congelación &amp; Bodegas</span>
                      <span className="font-bold text-primary tabular-nums">
                        52% Cobertura <span className="text-secondary font-normal">(Oportunidad activa)</span>
                      </span>
                    </div>
                    <div
                      aria-label="Capacidad instalada de frío 52 por ciento"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={52}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-primary h-full rounded-full w-[52%]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-space-lg pt-space-sm flex items-center justify-between text-label-md font-label-md">
                <span className="text-on-surface-variant">
                  Superficie tecnificada: <strong className="tabular-nums">85,000 Ha</strong>
                </span>
                <span className="inline-flex items-center text-secondary font-bold">
                  Alto Valor Agregado
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px] ml-1">
                    eco
                  </span>
                </span>
              </div>
            </article>

            {/* Sector 4 */}
            <article
              aria-labelledby="sector-comercio-h"
              className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                  <div>
                    <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider block">
                      Sector Clave 04
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary" id="sector-comercio-h">
                      Comercio, Servicios &amp; MRO Marino
                    </h3>
                  </div>
                  <span className="p-space-xs rounded bg-surface-container text-primary">
                    <span aria-hidden="true" className="material-symbols-outlined text-[24px]">
                      storefront
                    </span>
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                  Ecosistema de proveeduría offshore, astilleros de mantenimiento intermedio,
                  despachos aduanales consolidados y servicios corporativos financieros orientados
                  al creciente tráfico comercial del Golfo.
                </p>
                <div className="space-y-space-sm bg-surface-container-low p-space-md rounded-lg">
                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Densidad de Servicios Especializados</span>
                      <span className="font-bold text-primary tabular-nums">64% Cuota Regional</span>
                    </div>
                    <div
                      aria-label="Concentración de servicios 64 por ciento"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={64}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-secondary h-full rounded-full w-[64%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm mb-1 text-on-surface">
                      <span>Crecimiento Interanual de Empresas Nuevas</span>
                      <span className="font-bold text-primary tabular-nums">+9.4% Anual</span>
                    </div>
                    <div
                      aria-label="Tasa de creación de empresas sostenida"
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={70}
                      className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden"
                      role="progressbar"
                    >
                      <div className="bg-primary h-full rounded-full w-[70%]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-space-lg pt-space-sm flex items-center justify-between text-label-md font-label-md">
                <span className="text-on-surface-variant">
                  Población económicamente activa: <strong className="tabular-nums">72,400</strong>
                </span>
                <span className="inline-flex items-center text-secondary font-bold">
                  Expansión Urbana Firme
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px] ml-1">
                    domain
                  </span>
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Editorial Visual Interlude */}
      <section
        aria-label="Infraestructura en cifras"
        className="w-full bg-primary text-on-primary py-space-xl px-gutter relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div className="lg:col-span-7 space-y-space-md">
            <span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-widest block">
              Ventaja Competitiva Comprobada
            </span>
            <h2 className="font-display text-headline-lg text-on-primary [text-wrap:balance]">
              El Frente Marítimo del Valle de México y Bajío
            </h2>
            <p className="font-body-lg text-body-lg text-inverse-on-surface/85">
              Con el libramiento Tuxpan-Poza Rica y la autopista hacia Pachuca, las plantas
              armadoras y centros de distribución del Bajío ahorran hasta un 30% en costos de flete
              marítimo y despacho aduanal al utilizar las terminales tuxpeñas frente a las
              alternativas tradicionales.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-space-sm pt-space-xs">
              <div className="bg-primary-container p-space-sm rounded">
                <span className="font-label-sm text-label-sm text-secondary-container block uppercase">
                  Calado Muelle
                </span>
                <span className="font-headline-sm text-headline-sm text-on-primary font-bold tabular-nums">
                  14 Metros
                </span>
                <span className="font-body-sm text-body-sm text-inverse-on-surface/70 block">
                  Profundidad garantizada
                </span>
              </div>
              <div className="bg-primary-container p-space-sm rounded">
                <span className="font-label-sm text-label-sm text-secondary-container block uppercase">
                  Seguridad Vía
                </span>
                <span className="font-headline-sm text-headline-sm text-on-primary font-bold">
                  Tipo A4
                </span>
                <span className="font-body-sm text-body-sm text-inverse-on-surface/70 block">
                  Autopista 4 carriles
                </span>
              </div>
              <div className="bg-primary-container p-space-sm rounded col-span-2 sm:col-span-1">
                <span className="font-label-sm text-label-sm text-secondary-container block uppercase">
                  Incentivo Predial
                </span>
                <span className="font-headline-sm text-headline-sm text-on-primary font-bold tabular-nums">
                  Hasta 50%
                </span>
                <span className="font-body-sm text-body-sm text-inverse-on-surface/70 block">
                  Proyectos industriales
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-xl overflow-hidden shadow-xl bg-surface-container-high h-80 lg:h-96">
              <ResilientImage
                src={NEGOCIOS_TERMINAL_IMAGE}
                alt="Fotografía aérea editorial de alta resolución que muestra la terminal marítima moderna de contenedores en Tuxpan, Veracruz"
                fallbackTitle="Terminal Marítima Tuxpan"
                fallbackIcon="anchor"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-4 bg-secondary text-on-secondary p-space-sm rounded shadow-lg">
              <span className="font-label-sm text-label-sm uppercase tracking-wider block">
                Zona Franca Aduanal
              </span>
              <span className="font-title-md text-title-md">Recinto Fiscalizado Estratégico</span>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 3: Investment Opportunities */}
      <section
        aria-labelledby="cartera-inversion-title"
        className="w-full bg-surface-container-low py-space-2xl px-gutter"
        id="oportunidades-inversion"
      >
        <div className="max-w-7xl mx-auto space-y-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="max-w-2xl space-y-space-xs">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
                Portafolio de Capital
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary" id="cartera-inversion-title">
                Oportunidades de Inversión en Tuxpan
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Fichas ejecutivas validadas por el Consejo Coordinador Empresarial y la Dirección de
                Desarrollo Económico Municipal.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-space-xs" role="group" aria-label="Filtrar oportunidades por sector">
              <span className="font-label-sm text-label-sm text-on-surface-variant mr-1">
                Filtrar por escala:
              </span>
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'logistico', label: 'Logístico' },
                  { id: 'agro', label: 'Agro' },
                ] as const
              ).map((item) => {
                const isActive = sectorFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSectorFilter(item.id)}
                    className={`min-h-[44px] px-space-sm rounded-full font-label-md text-label-md transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary whitespace-nowrap ${
                      isActive
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container-highest hover:bg-surface-variant text-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
            {filteredOpportunities.map((opp) => (
              <div
                key={opp.id}
                aria-label={opp.title}
                className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between"
                role="article"
              >
                <div className="space-y-space-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-2 py-1 rounded font-bold uppercase tracking-wider">
                      {opp.badge}
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-bold">
                      {opp.status}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-primary">{opp.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {opp.description}
                  </p>
                  <div className="bg-surface-container-low p-space-sm rounded space-y-space-xs font-label-sm text-label-sm text-on-surface">
                    <div className="flex justify-between py-1">
                      <span className="text-on-surface-variant">TIR Estimada (5 años):</span>
                      <strong className="font-bold text-primary font-body-md text-body-md tabular-nums">
                        {opp.tir}
                      </strong>
                    </div>
                    <div className="flex justify-between py-1 gap-2">
                      <span className="text-on-surface-variant shrink-0">Incentivo Municipal:</span>
                      <span className="text-secondary font-bold text-right">{opp.incentive}</span>
                    </div>
                    <div className="flex justify-between py-1 gap-2">
                      <span className="text-on-surface-variant">{opp.capacityLabel}</span>
                      <strong className="font-bold text-primary text-right tabular-nums">
                        {opp.capacityValue}
                      </strong>
                    </div>
                    <div className="flex justify-between py-1 gap-2">
                      <span className="text-on-surface-variant">{opp.ticketLabel}</span>
                      <span className="font-bold text-primary tabular-nums">{opp.ticketValue}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-space-md pt-space-xs">
                  <button
                    type="button"
                    onClick={() => handleSelectOpportunity(opp)}
                    className={`w-full min-h-[48px] px-space-md font-label-lg text-label-lg rounded flex items-center justify-center gap-space-xs transition-all focus-visible:outline focus-visible:outline-[3px] ${
                      opp.ctaHighlight
                        ? 'bg-secondary hover:bg-on-secondary-container text-on-secondary focus-visible:outline-primary'
                        : 'bg-primary hover:bg-surface-tint text-on-primary focus-visible:outline-secondary'
                    }`}
                  >
                    <span>{opp.ctaLabel}</span>
                    <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Decision-Maker Inquiry Section */}
      <section
        aria-labelledby="enlace-institucional-title"
        className="w-full bg-surface-container py-space-2xl px-gutter"
        id="ventanilla-economica"
      >
        <div className="max-w-4xl mx-auto bg-surface-container-lowest p-space-xl rounded-xl shadow-md space-y-space-lg">
          <div className="text-center space-y-space-xs">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block">
              Atención a Inversionistas &amp; Cámaras
            </span>
            <h2 className="font-headline-md text-headline-md text-primary" id="enlace-institucional-title">
              Ventanilla de Enlace Económico Tuxpan
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
              Establezca contacto directo con los titulares de la Dirección de Desarrollo Económico
              Municipal, el Consejo Coordinador Empresarial y la Asociación de Terminales
              Portuarias.
            </p>
          </div>

          <form className="space-y-space-md" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface" htmlFor="input-nombre-ejecutivo">
                  Nombre y Apellido del Representante *
                </label>
                <input
                  id="input-nombre-ejecutivo"
                  type="text"
                  required
                  value={repName}
                  onChange={(e) => setRepName(e.target.value)}
                  placeholder="Lic. / Ing. Representante"
                  className="w-full min-h-[48px] px-space-sm bg-surface-container-lowest text-on-surface border border-outline-variant rounded focus:border-secondary focus:outline focus:outline-[3px] focus:outline-secondary"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface" htmlFor="input-empresa">
                  Razón Social o Fondo de Inversión *
                </label>
                <input
                  id="input-empresa"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Nombre de la corporación o consorcio"
                  className="w-full min-h-[48px] px-space-sm bg-surface-container-lowest text-on-surface border border-outline-variant rounded focus:border-secondary focus:outline focus:outline-[3px] focus:outline-secondary"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface" htmlFor="input-correo">
                  Correo Electrónico Institucional *
                </label>
                <input
                  id="input-correo"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejecutivo@empresa.com"
                  className="w-full min-h-[48px] px-space-sm bg-surface-container-lowest text-on-surface border border-outline-variant rounded focus:border-secondary focus:outline focus:outline-[3px] focus:outline-secondary"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface" htmlFor="select-interes">
                  Sector de Interés Estratégico *
                </label>
                <select
                  id="select-interes"
                  required
                  value={interestSector}
                  onChange={(e) => setInterestSector(e.target.value)}
                  className="w-full min-h-[48px] px-space-sm bg-surface-container-lowest text-on-surface border border-outline-variant rounded focus:border-secondary focus:outline focus:outline-[3px] focus:outline-secondary"
                >
                  <option value="">Seleccione un sector...</option>
                  <option value="puerto">Sector Portuario, Almacén &amp; Logística</option>
                  <option value="energia">Sector Energético y Gasoductos</option>
                  <option value="agro">Agroindustria, Ganadería y Cadena de Frío</option>
                  <option value="comercio">Comercio, Proveeduría &amp; Servicios</option>
                  <option value="inmobiliario">Parques Industriales y Terrenos Estratégicos</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-on-surface" htmlFor="input-mensaje">
                Descripción Breve del Proyecto o Consulta *
              </label>
              <textarea
                id="input-mensaje"
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Detalle el tipo de requerimiento, dimensión aproximada o interés en incentivos fiscales municipales..."
                className="w-full p-space-sm bg-surface-container-lowest text-on-surface border border-outline-variant rounded focus:border-secondary focus:outline focus:outline-[3px] focus:outline-secondary font-body-md text-body-md"
              />
            </div>

            <div className="flex items-center gap-space-xs">
              <input
                id="check-privacidad"
                type="checkbox"
                required
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="w-5 h-5 rounded border border-outline-variant text-secondary accent-secondary cursor-pointer"
              />
              <label className="font-body-sm text-body-sm text-on-surface-variant cursor-pointer" htmlFor="check-privacidad">
                He leído y acepto el tratamiento confidencial de datos conforme al aviso de
                privacidad de Revista 3 de 3.
              </label>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                  lock
                </span>
                Cifrado TLS 256-bit. Comunicación estricta con comisionados oficiales.
              </span>
              <button
                className="w-full sm:w-auto min-h-[48px] px-space-xl bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg rounded transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary shadow-sm"
                type="submit"
              >
                Enviar Solicitud Ejecutiva
              </button>
            </div>
          </form>

          {submittedNotice && (
            <div className="p-space-md bg-secondary-fixed text-on-secondary-fixed rounded flex items-start gap-space-sm" role="status">
              <span aria-hidden="true" className="material-symbols-outlined text-[24px] text-on-secondary-fixed">
                check_circle
              </span>
              <div>
                <strong className="font-title-md text-title-md block">
                  Solicitud enviada con éxito
                </strong>
                <span className="font-body-sm text-body-sm">{submittedNotice}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Footnote */}
      <section aria-label="Notas de gobernanza de datos" className="w-full bg-surface-container-high py-space-md px-gutter">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-space-sm font-label-sm text-label-sm text-on-surface-variant text-center md:text-left">
          <div className="flex items-center gap-space-xs">
            <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-secondary">
              analytics
            </span>
            <span>
              Fuentes primarias: ASIPONA Tuxpan, Secretaría de Economía de Veracruz (SEDECOP), INEGI
              y Archivo Editorial Revista 3 de 3.
            </span>
          </div>
          <div>
            <span>Registro de Propiedad Intelectual · Tuxpan, Veracruz · Q1-2025</span>
          </div>
        </div>
      </section>
    </div>
  );
}
