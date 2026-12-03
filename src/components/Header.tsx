import { useState } from 'react';
import { AccessibilityState, PageRoute, UserSession } from '../types/editorial';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  accessibility: AccessibilityState;
  onToggleContrast: () => void;
  onCycleTextScale: () => void;
  onToggleEasyReading: () => void;
  user: UserSession | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
}

const NAV_ITEMS: Array<{ route: PageRoute; label: string }> = [
  { route: 'inicio', label: 'Inicio' },
  { route: 'turismo', label: 'Turismo' },
  { route: 'negocios', label: 'Negocios' },
  { route: 'bienes-raices', label: 'Bienes Raíces' },
];

export function Header({
  activeRoute,
  onNavigate,
  accessibility,
  onToggleContrast,
  onCycleTextScale,
  onToggleEasyReading,
  user,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const textScaleLabel =
    accessibility.textScale === 'normal'
      ? 'Texto'
      : accessibility.textScale === 'lg'
        ? 'Texto +15%'
        : 'Texto +25%';

  return (
    <header className="fixed top-0 w-full z-50 bg-primary shadow-[0_4px_20px_-2px_rgba(13,13,13,0.35)]">
      {/* Top Accessibility & Edition Utility Bar */}
      <div className="w-full bg-primary-container px-gutter border-b border-secondary/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-9">
          <div className="flex items-center gap-space-sm min-w-0">
            <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase whitespace-nowrap">
              Edición Tuxpan, Ver.
            </span>
            <span className="hidden sm:inline text-secondary/40" aria-hidden="true">
              •
            </span>
            <span className="hidden sm:inline font-label-sm text-label-sm text-on-primary-container truncate">
              Diario Regional de Desarrollo &amp; Estilo de Vida
            </span>
          </div>

          <div className="flex items-center gap-space-xs shrink-0">
            <button
              aria-label="Herramienta de accesibilidad contraste"
              aria-pressed={accessibility.highContrast}
              onClick={onToggleContrast}
              className={`h-8 min-w-[44px] px-space-xs flex items-center justify-center rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap shrink-0 ${
                accessibility.highContrast
                  ? 'bg-secondary text-on-secondary'
                  : 'text-on-primary-container hover:text-on-primary'
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                contrast
              </span>
              <span className="font-label-sm text-label-sm ml-1 hidden md:inline">
                Contraste
              </span>
            </button>

            <button
              aria-label="Ajuste de tipografía y tamaño de texto"
              aria-pressed={accessibility.textScale !== 'normal'}
              onClick={onCycleTextScale}
              className={`h-8 min-w-[44px] px-space-xs flex items-center justify-center rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap shrink-0 ${
                accessibility.textScale !== 'normal'
                  ? 'bg-secondary text-on-secondary'
                  : 'text-on-primary-container hover:text-on-primary'
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                format_size
              </span>
              <span className="font-label-sm text-label-sm ml-1 hidden md:inline">
                {textScaleLabel}
              </span>
            </button>

            <button
              aria-label="Modo lectura fácil IHC"
              aria-pressed={accessibility.easyReading}
              onClick={onToggleEasyReading}
              className={`h-8 min-w-[44px] px-space-xs flex items-center justify-center rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap shrink-0 ${
                accessibility.easyReading
                  ? 'bg-secondary text-on-secondary'
                  : 'text-on-primary-container hover:text-on-primary'
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                menu_book
              </span>
              <span className="font-label-sm text-label-sm ml-1 hidden md:inline">
                Lectura Fácil
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="h-20 max-w-7xl mx-auto px-gutter flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          className="flex flex-col justify-center min-h-[44px] text-left focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary shrink-0"
        >
          <span className="font-headline-md text-[22px] sm:text-headline-md text-on-primary tracking-tight leading-none uppercase whitespace-nowrap">
            Revista 3 de 3
          </span>
          <span className="font-label-sm text-label-sm text-secondary-container mt-1 uppercase tracking-wider whitespace-nowrap hidden sm:block">
            Tuxpan · Turismo, Negocios y Bienes Raíces
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-space-xs" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.route)}
                className={`min-h-[44px] px-space-sm flex items-center rounded transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-secondary text-on-secondary font-title-md text-title-md'
                    : 'font-title-md text-title-md text-inverse-on-surface/80 hover:text-on-primary hover:bg-primary-container'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-space-sm shrink-0">
          {user ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col items-end">
                <span className="font-label-md text-label-md text-on-primary leading-tight">
                  {user.name}
                </span>
                <span className="font-label-sm text-label-sm text-secondary-container uppercase">
                  {user.role === 'inversionista' ? 'Inversionista' : 'Lector Ciudadano'}
                </span>
              </div>
              <button
                type="button"
                onClick={onLogout}
                title="Cerrar sesión"
                className="min-h-[44px] px-3 hidden sm:inline-flex items-center justify-center font-label-md text-label-md text-inverse-on-surface hover:text-on-primary bg-primary-container rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap"
              >
                Salir
              </button>
              <div
                className="w-9 h-9 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-title-md font-bold ring-1 ring-secondary-container"
                aria-label={`Sesión activa: ${user.name}`}
              >
                {user.name.slice(0, 2).toUpperCase()}
              </div>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="min-h-[44px] px-space-md hidden sm:inline-flex items-center justify-center font-label-lg text-label-lg text-on-secondary bg-secondary hover:bg-on-secondary-container rounded transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary whitespace-nowrap shrink-0"
              >
                Acceso
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="min-h-[44px] px-space-md hidden md:inline-flex items-center justify-center font-label-lg text-label-lg text-inverse-on-surface hover:text-on-primary hover:bg-primary-container rounded transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-secondary whitespace-nowrap shrink-0"
              >
                Registro
              </button>
              <button
                type="button"
                aria-label="Abrir acceso de usuario"
                onClick={() => onOpenAuth('login')}
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center ring-1 ring-secondary/50 hover:ring-secondary transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <span className="material-symbols-outlined text-on-primary text-[18px]" aria-hidden="true">
                  person
                </span>
              </button>
            </>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded bg-primary-container text-on-primary hover:text-secondary-container transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-primary-container border-t border-secondary/20 px-gutter py-space-sm space-y-2 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`min-h-[44px] px-space-sm rounded text-left flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-secondary text-on-secondary font-title-md'
                      : 'text-inverse-on-surface hover:bg-primary'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              );
            })}
          </nav>

          {!user ? (
            <div className="pt-2 border-t border-secondary/20 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('login');
                }}
                className="min-h-[44px] rounded bg-secondary text-on-secondary font-label-lg text-label-lg"
              >
                Acceso
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('register');
                }}
                className="min-h-[44px] rounded bg-primary text-on-primary font-label-lg text-label-lg border border-secondary/40"
              >
                Registro
              </button>
            </div>
          ) : (
            <div className="pt-2 border-t border-secondary/20 flex items-center justify-between">
              <span className="font-label-md text-inverse-on-surface">
                {user.name} · {user.role === 'inversionista' ? 'Inversionista' : 'Ciudadano'}
              </span>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="min-h-[44px] px-4 rounded bg-primary text-secondary-container font-label-md"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
