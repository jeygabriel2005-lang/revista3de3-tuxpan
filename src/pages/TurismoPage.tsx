import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { TOURISM_DESTINATIONS } from '../data/tuxpanData';
import { TourismCategory, TourismDestination, ViewportMode } from '../types/editorial';

interface TurismoPageProps {
  onSelectDestination: (destination: TourismDestination) => void;
  savedDestinations: string[];
}

const CATEGORIES: Array<{ id: TourismCategory; label: string; icon: string; count?: number }> = [
  { id: 'all', label: 'Todos los destinos', icon: 'grid_view', count: TOURISM_DESTINATIONS.length },
  { id: 'playas', label: 'Playas y Arrecifes', icon: 'surfing' },
  { id: 'ecoturismo', label: 'Ecoturismo y Manglares', icon: 'forest' },
  { id: 'gastronomia', label: 'Gastronomía Huasteca', icon: 'restaurant' },
  { id: 'cultura', label: 'Cultura y Tradición', icon: 'account_balance' },
];

export function TurismoPage({ onSelectDestination, savedDestinations }: TurismoPageProps) {
  const [activeCategory, setActiveCategory] = useState<TourismCategory>('all');
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');

  const filteredDestinations =
    activeCategory === 'all'
      ? TOURISM_DESTINATIONS
      : TOURISM_DESTINATIONS.filter((d) => d.category === activeCategory);

  const wrapperMaxWidth =
    viewportMode === 'mobile' ? '360px' : viewportMode === 'tablet' ? '768px' : '1280px';

  const viewportBadge =
    viewportMode === 'mobile'
      ? '360px · Móvil'
      : viewportMode === 'tablet'
        ? '768px · Tableta'
        : '1280px · Desktop';

  const gridColsClass =
    viewportMode === 'mobile'
      ? 'grid-cols-1'
      : viewportMode === 'tablet'
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="flex flex-col w-full">
      {/* SECTION HEADER & RESPONSIVE VIEW SIMULATOR SELECTOR */}
      <section className="w-full bg-surface-container-low py-space-lg px-gutter">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="max-w-2xl">
            <div className="flex items-center gap-space-xs text-secondary mb-space-xs">
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                explore
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                Volumen XI · Destinos del Golfo
              </span>
            </div>
            <h1 className="font-display text-display-mobile md:text-display text-primary tracking-tight [text-wrap:balance]">
              Turismo Costero e Histórico
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs">
              Guía curada de enclaves vírgenes, ecosistemas estuarinos y herencia gastronómica en
              Tuxpan, Veracruz. Diseñada para navegación bajo luz diurna intensa y consulta ágil en
              trayecto.
            </p>
          </div>

          {/* IHC Responsive Viewport Toolbar */}
          <div className="bg-surface-container-lowest p-space-xs rounded-xl shadow-sm flex flex-col gap-space-xs self-start md:self-auto min-w-[280px] no-print">
            <div className="flex items-center justify-between px-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  devices
                </span>
                Simulador Vista IHC
              </span>
              <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-bold tabular-nums">
                {viewportBadge}
              </span>
            </div>

            <div
              aria-label="Simulador de resolución de pantalla"
              className="flex items-center gap-1 bg-surface-container p-1 rounded-lg"
              role="group"
            >
              <button
                aria-pressed={viewportMode === 'mobile'}
                onClick={() => setViewportMode('mobile')}
                type="button"
                className={`flex-1 min-h-[44px] px-space-xs flex items-center justify-center gap-1 rounded font-label-md text-label-md transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary whitespace-nowrap ${
                  viewportMode === 'mobile'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  smartphone
                </span>
                <span>360px</span>
              </button>

              <button
                aria-pressed={viewportMode === 'tablet'}
                onClick={() => setViewportMode('tablet')}
                type="button"
                className={`flex-1 min-h-[44px] px-space-xs flex items-center justify-center gap-1 rounded font-label-md text-label-md transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary whitespace-nowrap ${
                  viewportMode === 'tablet'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  tablet_mac
                </span>
                <span>768px</span>
              </button>

              <button
                aria-pressed={viewportMode === 'desktop'}
                onClick={() => setViewportMode('desktop')}
                type="button"
                className={`flex-1 min-h-[44px] px-space-xs flex items-center justify-center gap-1 rounded font-label-md text-label-md transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary whitespace-nowrap ${
                  viewportMode === 'desktop'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  desktop_windows
                </span>
                <span>1280px</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HICK'S LAW ACCESSIBLE FILTER BAR (Max 5 categories, >44px touch targets) */}
      <section className="w-full bg-surface-container-lowest py-space-sm px-gutter shadow-sm sticky top-[116px] z-30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
          <div
            aria-label="Categorías turísticas de Tuxpan (Ley de Hick - 5 elecciones óptimas)"
            className="flex items-center gap-space-xs overflow-x-auto pb-1 sm:pb-0 no-scrollbar"
            role="tablist"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[44px] px-space-md py-space-xs rounded-full font-label-md text-label-md flex items-center gap-2 whitespace-nowrap shrink-0 transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                  {cat.count !== undefined && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums ${
                        isSelected
                          ? 'bg-surface/20 text-on-primary'
                          : 'bg-surface-container-highest text-on-surface'
                      }`}
                    >
                      {cat.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary" aria-hidden="true" />
            <span>
              Accesibilidad física auditada en campo
              {savedDestinations.length > 0 && ` · ${savedDestinations.length} en tu ruta`}
            </span>
          </div>
        </div>
      </section>

      {/* MAIN WRAPPER WITH DYNAMIC VIEWPORT CONTAINER */}
      <div className="w-full bg-surface py-space-xl px-gutter transition-all duration-300">
        <div
          className="w-full mx-auto transition-all duration-300"
          style={{ maxWidth: wrapperMaxWidth }}
        >
          {/* DESTINATIONS GRID */}
          <div className={`grid ${gridColsClass} gap-space-lg`}>
            {filteredDestinations.map((dest) => {
              const isSaved = savedDestinations.includes(dest.id);
              return (
                <article
                  key={dest.id}
                  className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative w-full h-56 overflow-hidden bg-surface-container">
                      <ResilientImage
                        src={dest.imageUrl}
                        alt={dest.imageAlt}
                        fallbackTitle={dest.title}
                        fallbackIcon={dest.badgeIcon}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-secondary text-on-secondary px-space-xs py-1 rounded font-label-sm text-label-sm uppercase tracking-wider flex items-center gap-1 shadow-md">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          {dest.badgeIcon}
                        </span>
                        {dest.badgeText}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-primary/80 backdrop-blur-sm text-on-primary px-space-xs py-0.5 rounded font-label-sm text-label-sm">
                        {dest.locationBadge}
                      </div>
                    </div>

                    <div className="p-space-md">
                      <div className="flex items-center justify-between text-secondary font-label-sm text-label-sm uppercase tracking-wider mb-space-xs">
                        <span>{dest.categoryLabel}</span>
                        <span className="flex items-center text-on-surface font-title-md tabular-nums">
                          <span
                            className="material-symbols-outlined text-secondary text-[16px] mr-1"
                            aria-hidden="true"
                          >
                            star
                          </span>
                          {dest.rating}
                        </span>
                      </div>

                      <h2 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors mb-space-xs flex items-center justify-between gap-2">
                        <span>{dest.title}</span>
                        {isSaved && (
                          <span
                            className="material-symbols-outlined text-secondary text-[18px]"
                            title="Guardado en tu ruta"
                          >
                            bookmark_added
                          </span>
                        )}
                      </h2>

                      <p className="font-body-md text-body-md text-on-surface-variant max-w-prose line-clamp-3 mb-space-md">
                        {dest.description}
                      </p>

                      {/* Indicators: Cost & Physical Accessibility */}
                      <div className="bg-surface-container-low rounded-lg p-space-xs space-y-space-xs font-label-sm text-label-sm">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-on-surface-variant flex items-center gap-1 shrink-0">
                            <span
                              className="material-symbols-outlined text-[16px] text-secondary"
                              aria-hidden="true"
                            >
                              payments
                            </span>
                            Inversión estimada:
                          </span>
                          <span className="font-title-md text-primary font-bold text-right tabular-nums">
                            {dest.costEstimate}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-on-surface-variant flex items-center gap-1 shrink-0">
                            <span
                              className="material-symbols-outlined text-[16px] text-secondary"
                              aria-hidden="true"
                            >
                              accessible_forward
                            </span>
                            Accesibilidad física:
                          </span>
                          <span className="font-label-sm text-label-sm font-semibold text-secondary-container bg-primary px-2 py-0.5 rounded flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              {dest.accessibilityIcon}
                            </span>
                            <span className="truncate">{dest.accessibilityLabel}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-space-md pt-0">
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      className="w-full min-h-[48px] px-space-md bg-primary hover:bg-primary-container text-on-primary rounded font-label-lg text-label-lg flex items-center justify-center gap-space-xs transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary"
                    >
                      <span>Ver Guía del Destino</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* INTERFACE ERGONOMICS & ACCESSIBILITY FOOTNOTE */}
      <section className="w-full bg-surface-container py-space-lg px-gutter border-t border-secondary/15">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
          <div className="flex items-start gap-space-sm max-w-4xl">
            <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                verified_user
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="font-title-md text-title-md text-primary flex flex-wrap items-center gap-2">
                Compromiso IHC y Accesibilidad Editorial
                <span className="bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold px-2 py-0.5 rounded uppercase">
                  Heurística #1 Nielsen
                </span>
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                <strong>Filtros con memoria de estado visible (Heurística #1):</strong> la
                selección activa se conserva perceptiblemente mediante contraste elevado y foco
                delimitado. <strong>Descripciones cortas:</strong> oraciones de menos de 70
                caracteres por renglón que eliminan la fatiga cognitiva durante la exploración
                turística. <strong>Contraste solar validado:</strong> combinaciones tipográficas
                calculadas para exteriores bajo luz solar directa en la costa de Tuxpan (ratio &gt;
                7:1 en fondos neutros y oscuros).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-space-sm shrink-0">
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-widest bg-surface-container-lowest px-space-sm py-2 rounded shadow-sm">
              WCAG 2.2 AAA Ready
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
