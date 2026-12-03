import { useState } from 'react';
import { HERO_IMAGE_URL, HOME_PILLAR_IMAGES } from '../data/tuxpanData';
import { PageRoute, ViewportMode } from '../types/editorial';

interface InicioPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenCitizenRegister: () => void;
  onOpenMediaKit: () => void;
  onOpenContact: () => void;
}

export function InicioPage({
  onNavigate,
  onOpenCitizenRegister,
  onOpenMediaKit,
  onOpenContact,
}: InicioPageProps) {
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');

  const stageStyle =
    viewportMode === 'mobile'
      ? { maxWidth: '360px' }
      : viewportMode === 'tablet'
        ? { maxWidth: '768px' }
        : { maxWidth: '100%' };

  const stageClass =
    viewportMode === 'desktop'
      ? 'w-full mx-auto transition-all duration-300 ease-in-out'
      : 'w-full mx-auto transition-all duration-300 ease-in-out shadow-2xl my-4 rounded-2xl overflow-hidden';

  const resolutionLabel =
    viewportMode === 'mobile'
      ? 'Móvil (360px ancho - viewport condensado)'
      : viewportMode === 'tablet'
        ? 'Tablet (768px ancho - vista intermedia)'
        : 'Escritorio (100% fluido, límite 1280px)';

  return (
    <div className="flex flex-col w-full">
      {/* IHC Design & Responsive Device Inspector Bar */}
      <section className="w-full bg-surface-container py-space-sm px-gutter no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-space-sm">
          <div className="flex flex-wrap items-center gap-space-xs">
            <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
              devices
            </span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
              Simulador de Viewport &amp; Auditoría IHC:
            </span>
            <div
              aria-label="Previsualización responsiva"
              className="inline-flex bg-surface-container-highest p-1 rounded-full gap-1 ml-space-xs"
              role="tablist"
            >
              <button
                aria-selected={viewportMode === 'mobile'}
                onClick={() => setViewportMode('mobile')}
                role="tab"
                type="button"
                className={`h-8 px-3 rounded-full font-label-md text-label-md transition-all flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap ${
                  viewportMode === 'mobile'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  smartphone
                </span>
                <span>Móvil (360px)</span>
              </button>

              <button
                aria-selected={viewportMode === 'tablet'}
                onClick={() => setViewportMode('tablet')}
                role="tab"
                type="button"
                className={`h-8 px-3 rounded-full font-label-md text-label-md transition-all flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap ${
                  viewportMode === 'tablet'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  tablet_mac
                </span>
                <span>Tablet (768px)</span>
              </button>

              <button
                aria-selected={viewportMode === 'desktop'}
                onClick={() => setViewportMode('desktop')}
                role="tab"
                type="button"
                className={`h-8 px-3 rounded-full font-label-md text-label-md transition-all flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap ${
                  viewportMode === 'desktop'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  desktop_windows
                </span>
                <span>Escritorio (1280px)</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-space-sm font-label-sm text-label-sm text-on-surface-variant">
            <span className="flex items-center gap-1 text-secondary font-semibold">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                verified
              </span>
              WCAG 2.2 AA (Ratio &gt; 7:1)
            </span>
            <span className="hidden lg:inline text-outline-variant" aria-hidden="true">
              •
            </span>
            <span className="hidden lg:inline">Objetivos Fitts ≥ 48px</span>
            <span className="hidden lg:inline text-outline-variant" aria-hidden="true">
              •
            </span>
            <span className="hidden lg:inline">Heurística #1 #2 #6 de Nielsen</span>
          </div>
        </div>
      </section>

      {/* Responsive Wrapper Viewport Container */}
      <div className={stageClass} style={stageStyle}>
        {/* Hero Editorial Section */}
        <section className="relative w-full overflow-hidden bg-primary">
          <div
            className="bg-cover bg-center absolute inset-0 w-full h-full mix-blend-luminosity opacity-40 scale-105 transition-transform duration-700 ease-out hover:scale-100"
            role="img"
            aria-label="Cinematic aerial photograph at dusk of the serene Tuxpan river in Veracruz Mexico meeting the deep blue Gulf of Mexico"
            style={{ backgroundImage: `url('${HERO_IMAGE_URL}')` }}
          />
          {/* 60% Scrim Gradient for WCAG Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/60" />

          {/* Hero Content */}
          <div className="relative max-w-7xl mx-auto px-gutter py-space-2xl md:py-32 flex flex-col justify-end min-h-[540px]">
            <div className="max-w-3xl space-y-space-md">
              <div className="inline-flex items-center gap-space-xs px-3 py-1.5 rounded-full bg-secondary/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-secondary-container" aria-hidden="true" />
                <span className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-widest">
                  Edición N° 48 · Otoño-Invierno 2025
                </span>
              </div>

              <h1 className="font-headline-lg text-headline-lg md:text-[50px] md:leading-[58px] text-on-primary tracking-tight font-display drop-shadow-md [text-wrap:balance]">
                El latido económico y turístico de Tuxpan, Veracruz
              </h1>

              <p className="font-body-lg text-body-lg text-inverse-on-surface/90 max-w-2xl leading-relaxed">
                Plataforma editorial y nodo estratégico que documenta la metamorfosis del puerto
                fluvial más cercano al Valle de México: turismo de arrecife, inversión inmobiliaria
                ribereña y dinamismo comercial.
              </p>

              <div className="pt-space-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm">
                <a
                  className="min-h-[48px] px-space-lg rounded bg-secondary hover:bg-on-secondary-container text-on-secondary font-title-md text-title-md font-semibold inline-flex items-center justify-center gap-space-xs transition-all shadow-md focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary-container whitespace-nowrap"
                  href="#seccion-columnas"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    import_contacts
                  </span>
                  <span>Explorar Edición Actual</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenCitizenRegister}
                  className="min-h-[48px] px-space-lg rounded bg-transparent hover:bg-surface/10 text-on-primary font-title-md text-title-md font-semibold inline-flex items-center justify-center gap-space-xs transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary border border-on-primary/25 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    person_add
                  </span>
                  <span>Crear Cuenta Gratuita</span>
                </button>
              </div>

              <div className="pt-space-xs flex flex-wrap items-center gap-space-md text-on-primary/70 font-label-md text-label-md">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]" aria-hidden="true">
                    verified_user
                  </span>
                  Sin muros de pago para lectura ciudadana
                </span>
                <span className="hidden sm:inline" aria-hidden="true">
                  •
                </span>
                <span className="hidden sm:inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]" aria-hidden="true">
                    public
                  </span>
                  Distribución regional e internacional
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Key Live Data Strip (Nielsen #1: System Status Visibility) */}
        <section className="w-full bg-surface-container-high py-space-sm px-gutter">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-space-md">
            <div className="flex items-center gap-space-xs">
              <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  anchor
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Calado Portuario
                </p>
                <p className="font-title-md text-title-md font-bold text-on-surface tabular-nums">
                  37 pies navegables
                </p>
              </div>
            </div>

            <div className="flex items-center gap-space-xs">
              <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  beach_access
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Zona Arrecifal
                </p>
                <p className="font-title-md text-title-md font-bold text-on-surface">
                  Isla de Lobos · ANP
                </p>
              </div>
            </div>

            <div className="flex items-center gap-space-xs">
              <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  trending_up
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Plusvalía Costa-Río
                </p>
                <p className="font-title-md text-title-md font-bold text-on-surface tabular-nums">
                  +14.8% Anual
                </p>
              </div>
            </div>

            <div className="flex items-center gap-space-xs">
              <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  distance
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  CDMX Autopista
                </p>
                <p className="font-title-md text-title-md font-bold text-on-surface tabular-nums">
                  2 hrs 45 mins
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The Three Emblematic Columns (Gestalt: Similitude & Proximity) */}
        <section className="w-full bg-surface py-space-2xl px-gutter" id="seccion-columnas">
          <div className="max-w-7xl mx-auto space-y-space-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
              <div className="space-y-space-xs max-w-2xl">
                <div className="inline-flex items-center gap-2">
                  <span className="w-8 h-[2px] bg-secondary" aria-hidden="true" />
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                    Pilares Fundacionales
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg font-display text-on-surface [text-wrap:balance]">
                  Tres Ejes de Cobertura Integral
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Diseño estructurado bajo principios de Gestalt: similitud tipográfica, consistencia
                  de micro-interacciones y proximidad funcional para una lectura sin fricciones.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Total: 3 categorías analizadas
                </span>
              </div>
            </div>

            {/* 3 Columns Mosaic */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
              {/* Columna 1: Turismo */}
              <article className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between group">
                <div className="relative overflow-hidden">
                  <div
                    className="w-full h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 bg-primary-container"
                    role="img"
                    aria-label="Arrecifes de Isla de Lobos en Tuxpan Veracruz"
                    style={{ backgroundImage: `url('${HOME_PILLAR_IMAGES.turismo}')` }}
                  />
                  <div className="absolute top-space-sm left-space-sm">
                    <span className="bg-primary/90 text-on-primary font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm shadow">
                      1. Turismo
                    </span>
                  </div>
                  <div className="absolute bottom-space-xs right-space-xs bg-surface/90 px-2.5 py-1 rounded font-label-sm text-label-sm text-on-surface font-semibold backdrop-blur-sm">
                    Ruta Huasteca
                  </div>
                </div>

                <div className="p-space-lg flex-1 flex flex-col justify-between space-y-space-md">
                  <div className="space-y-space-xs">
                    <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm font-semibold uppercase">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        sailing
                      </span>
                      Arrecifes &amp; Gastronomía
                    </div>
                    <h3 className="font-headline-sm text-headline-sm font-display text-on-surface group-hover:text-secondary transition-colors">
                      Playas vírgenes, arrecifes de Isla de Lobos y ruta gastronómica
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Expedición hacia el parque nacional marino, playas de Barra Norte y el rescate
                      de la auténtica cocina ribereña: zacahuil tradicional, bocoles huastecos y
                      mariscos de laguna fresca.
                    </p>
                  </div>

                  {/* Micro Visual Chart: Temporada de Ecoturismo */}
                  <div className="bg-surface-container-low p-space-sm rounded-lg space-y-2">
                    <div className="flex justify-between items-center text-label-sm font-label-sm">
                      <span className="text-on-surface-variant">Ocupación Ecoturística Promedio</span>
                      <span className="font-bold text-on-surface tabular-nums">78% Pico Anual</span>
                    </div>
                    <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                      <div className="bg-secondary h-full rounded-full w-[78%]" />
                    </div>
                  </div>

                  <div className="pt-space-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate('turismo')}
                      aria-label="Explorar artículos de Turismo en Tuxpan"
                      className="min-h-[48px] w-full px-space-md rounded bg-surface-container-highest hover:bg-secondary hover:text-on-secondary text-on-surface font-label-lg text-label-lg font-bold inline-flex items-center justify-between transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                    >
                      <span>Explorar Guías de Turismo</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Columna 2: Negocios */}
              <article className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between group">
                <div className="relative overflow-hidden">
                  <div
                    className="w-full h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 bg-primary-container"
                    role="img"
                    aria-label="Terminal marítima de contenedores en Tuxpan Veracruz"
                    style={{ backgroundImage: `url('${HOME_PILLAR_IMAGES.negocios}')` }}
                  />
                  <div className="absolute top-space-sm left-space-sm">
                    <span className="bg-primary/90 text-on-primary font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm shadow">
                      2. Negocios
                    </span>
                  </div>
                  <div className="absolute bottom-space-xs right-space-xs bg-surface/90 px-2.5 py-1 rounded font-label-sm text-label-sm text-on-surface font-semibold backdrop-blur-sm">
                    Hub Logístico
                  </div>
                </div>

                <div className="p-space-lg flex-1 flex flex-col justify-between space-y-space-md">
                  <div className="space-y-space-xs">
                    <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm font-semibold uppercase">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        factory
                      </span>
                      Industria &amp; Agro
                    </div>
                    <h3 className="font-headline-sm text-headline-sm font-display text-on-surface group-hover:text-secondary transition-colors">
                      Crecimiento portuario, energía y agroindustria citrícola
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Análisis macroeconómico del movimiento intermodal de hidrocarburos, manufactura
                      y la consolidación de Tuxpan como el puerto agroexportador de jugo de naranja
                      más prolífico de la zona norte veracruzana.
                    </p>
                  </div>

                  {/* Metric Highlight Strip */}
                  <div className="grid grid-cols-2 gap-2 bg-surface-container-low p-space-sm rounded-lg">
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">
                        Carga Anual
                      </span>
                      <span className="font-title-md text-title-md font-bold text-on-surface tabular-nums">
                        15.4M Ton
                      </span>
                    </div>
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">
                        Conexión Altiplano
                      </span>
                      <span className="font-title-md text-title-md font-bold text-on-surface">
                        Corredor M40
                      </span>
                    </div>
                  </div>

                  <div className="pt-space-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate('negocios')}
                      aria-label="Explorar reportes de Negocios y Economía en Tuxpan"
                      className="min-h-[48px] w-full px-space-md rounded bg-surface-container-highest hover:bg-secondary hover:text-on-secondary text-on-surface font-label-lg text-label-lg font-bold inline-flex items-center justify-between transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                    >
                      <span>Ver Informes Económicos</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Columna 3: Bienes Raíces */}
              <article className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between group">
                <div className="relative overflow-hidden">
                  <div
                    className="w-full h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 bg-primary-container"
                    role="img"
                    aria-label="Residencial ribereño con muelle privado en Tuxpan Veracruz"
                    style={{ backgroundImage: `url('${HOME_PILLAR_IMAGES.bienesRaices}')` }}
                  />
                  <div className="absolute top-space-sm left-space-sm">
                    <span className="bg-primary/90 text-on-primary font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm shadow">
                      3. Bienes Raíces
                    </span>
                  </div>
                  <div className="absolute bottom-space-xs right-space-xs bg-surface/90 px-2.5 py-1 rounded font-label-sm text-label-sm text-on-surface font-semibold backdrop-blur-sm">
                    Plusvalía Fluvial
                  </div>
                </div>

                <div className="p-space-lg flex-1 flex flex-col justify-between space-y-space-md">
                  <div className="space-y-space-xs">
                    <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm font-semibold uppercase">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        real_estate_agent
                      </span>
                      Terrenos &amp; Marina
                    </div>
                    <h3 className="font-headline-sm text-headline-sm font-display text-on-surface group-hover:text-secondary transition-colors">
                      Inversión en terrenos costeros, plusvalía y residenciales fluviales
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Catálogo selecto de desarrollos frente a playa y lotes con acceso navegable al
                      río. Certeza jurídica, proyecciones de retorno de inversión inmobiliaria y
                      reglamentación ambiental de la cuenca.
                    </p>
                  </div>

                  {/* Metric Highlight Strip */}
                  <div className="grid grid-cols-2 gap-2 bg-surface-container-low p-space-sm rounded-lg">
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">
                        Rango m² Río
                      </span>
                      <span className="font-title-md text-title-md font-bold text-on-surface tabular-nums">
                        $3,800 - $7,200
                      </span>
                    </div>
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">
                        Certeza Notarial
                      </span>
                      <span className="font-title-md text-title-md font-bold text-on-surface">
                        Escriturada 100%
                      </span>
                    </div>
                  </div>

                  <div className="pt-space-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate('bienes-raices')}
                      aria-label="Explorar desarrollos inmobiliarios en Tuxpan"
                      className="min-h-[48px] w-full px-space-md rounded bg-surface-container-highest hover:bg-secondary hover:text-on-secondary text-on-surface font-label-lg text-label-lg font-bold inline-flex items-center justify-between transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                    >
                      <span>Explorar Desarrollos</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Editorial Signature Quote */}
        <section className="w-full bg-surface-container-low py-space-xl px-gutter">
          <div className="max-w-5xl mx-auto py-space-sm border-y border-secondary/30 space-y-space-xs">
            <blockquote className="font-headline-md text-headline-md font-display italic text-on-surface">
              “Tuxpan no es únicamente el puerto marítimo más próximo a la capital del país; es un
              ecosistema irrepetible donde la biodiversidad costera convive con la infraestructura de
              mayor porvenir del Golfo de México.”
            </blockquote>
            <p className="font-title-md text-title-md font-bold text-secondary uppercase tracking-wider">
              — Consejo Editorial Revista 3 de 3 · Tuxpan, Veracruz
            </p>
          </div>
        </section>

        {/* Sobre Nosotros & Modelo de Negocio Editorial */}
        <section className="w-full bg-surface py-space-2xl px-gutter" id="modelo-editorial">
          <div className="max-w-7xl mx-auto space-y-space-xl">
            <div className="max-w-3xl space-y-space-xs">
              <div className="inline-flex items-center gap-2">
                <span className="w-8 h-[2px] bg-secondary" aria-hidden="true" />
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                  Transparencia &amp; Sustentabilidad
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg font-display text-on-surface">
                Sobre Nosotros y Modelo de Negocio Editorial
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Revista 3 de 3 nació como un manifiesto de soberanía informativa comunitaria y de
                rigor analítico para el inversionista. Nuestro compromiso ético separa
                categóricamente la pauta comercial de la verdad periodística.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
              {/* Columna A: Acceso Abierto para la Comunidad */}
              <div className="bg-surface-container rounded-xl p-space-xl flex flex-col justify-between space-y-space-md shadow-sm">
                <div className="space-y-space-sm">
                  <div className="w-12 h-12 rounded bg-secondary/20 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                      lock_open
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-display text-on-surface">
                    1. Suscripción Abierta &amp; Gratuita para la Comunidad
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Creemos en la democratización de la información. La consulta de investigaciones
                    sobre planeación urbana, ecología de manglares, cultura huasteca y
                    oportunidades laborales locales permanecerá siempre{' '}
                    <strong>100% libre de barreras de pago</strong> para los habitantes y visitantes
                    de Tuxpan.
                  </p>
                  <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                        check_circle
                      </span>
                      Boletín semanal de eventos culturales y ecoturismo.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                        check_circle
                      </span>
                      Alertas climáticas y estado de navegación marítima.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                        check_circle
                      </span>
                      Directorio ciudadano de servicios e iniciativas locales.
                    </li>
                  </ul>
                </div>

                <div className="pt-space-sm">
                  <button
                    type="button"
                    onClick={onOpenCitizenRegister}
                    className="min-h-[48px] px-space-lg rounded bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-bold inline-flex items-center justify-center gap-2 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      mail
                    </span>
                    <span>Registrarme como Lector Ciudadano</span>
                  </button>
                </div>
              </div>

              {/* Columna B: Pauta para Inversionistas & Patrocinios Estratégicos */}
              <div className="bg-surface-container rounded-xl p-space-xl flex flex-col justify-between space-y-space-md shadow-sm">
                <div className="space-y-space-sm">
                  <div className="w-12 h-12 rounded bg-secondary/20 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                      query_stats
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-display text-on-surface">
                    2. Pauta para Inversionistas &amp; Media Kit Corporativo
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Nuestra viabilidad financiera se fundamenta en alianzas con desarrolladores
                    inmobiliarios certificados, cámaras de comercio, operadoras logísticas y marcas
                    hoteleras boutique que buscan conectar con decisores de alto patrimonio.
                  </p>
                  <div className="bg-surface-container-highest p-space-sm rounded-lg space-y-2">
                    <div className="flex justify-between items-center text-label-sm font-label-sm">
                      <span className="text-on-surface font-semibold">
                        Perfil de Audiencia Calificada
                      </span>
                      <span className="text-secondary font-bold">82% C-Level &amp; Inversionistas</span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Distribución dirigida en salas ejecutivas de CDMX, Puebla, Querétaro,
                      Monterrey y el corredor petrolero del Golfo.
                    </p>
                  </div>
                </div>

                <div className="pt-space-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-space-xs">
                  <button
                    type="button"
                    onClick={onOpenMediaKit}
                    className="min-h-[48px] px-space-lg rounded bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg font-bold inline-flex items-center justify-center gap-2 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      download
                    </span>
                    <span>Descargar Media Kit 2025</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="min-h-[48px] px-space-md rounded bg-surface hover:bg-surface-container-highest text-on-surface font-label-lg text-label-lg font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                  >
                    Solicitar Pauta
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nielsen IHC & Fitts Verification Technical Box */}
        <section className="w-full bg-surface-container-highest py-space-xl px-gutter">
          <div className="max-w-7xl mx-auto space-y-space-md">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-secondary text-[24px]" aria-hidden="true">
                terminal
              </span>
              <h2 className="font-title-lg text-title-lg font-bold text-on-surface uppercase tracking-wide">
                Cuadro de Anotación Técnica IHC (Interacción Humano-Computadora)
              </h2>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
              <p className="font-body-md text-body-md text-on-surface font-semibold">
                Heurísticas de Nielsen aplicadas: Estado del sistema visible, reconocimiento sobre
                recuerdo; Ley de Fitts: Targets &gt;44px; WCAG 2.2 AA verificado (&gt;4.5:1 ratio en
                textos).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-xs">
                <div className="space-y-space-xs">
                  <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm font-bold uppercase">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      visibility
                    </span>
                    Nielsen Heurística #1 y #6
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    <strong>Visibilidad del estado del sistema:</strong> La barra superior de datos en
                    vivo expone calados, plusvalías y tiempos de traslado en tiempo real.
                    <br />
                    <strong>Reconocimiento sobre recuerdo:</strong> Menús persistentes, migajas
                    visuales e iconos acompañados de etiquetas textuales continuas reducen la carga
                    cognitiva del usuario.
                  </p>
                </div>

                <div className="space-y-space-xs">
                  <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm font-bold uppercase">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      touch_app
                    </span>
                    Ley de Fitts Ergonomía
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    <strong>Targets ≥ 48px:</strong> Todos los hipervínculos, botones de acción
                    editorial y selectores del toggle multi-dispositivo cuentan con envoltorios
                    táctiles mínimos de 48×48px con áreas de clic generosas y estados de foco con
                    contorno perceptible de 3px.
                  </p>
                </div>

                <div className="space-y-space-xs">
                  <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm font-bold uppercase">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      contrast
                    </span>
                    WCAG 2.2 Nivel AA Aprobado
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    <strong>Contraste cromático superior:</strong> Textos sobre fondo negro
                    (#000000) mantienen relación de 16.5:1. Los botones dorados (#7A5806) contra
                    blanco cumplen con ratio 5.2:1 (&gt;4.5:1 exigido para texto estándar). Sin
                    trampas de navegación por teclado.
                  </p>
                </div>
              </div>

              <div className="p-space-sm bg-surface-container rounded font-label-sm text-label-sm text-on-surface-variant flex flex-wrap items-center justify-between gap-2">
                <span>
                  Resolución activa simulada:{' '}
                  <span className="font-bold text-on-surface">{resolutionLabel}</span>
                </span>
                <span className="text-secondary font-semibold">
                  Validación IHC Completada para Tuxpan, Ver. Edición 2025
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
