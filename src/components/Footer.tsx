import { PageRoute } from '../types/editorial';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLegal: (doc: 'privacidad' | 'terminos' | 'contacto') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="w-full bg-primary text-inverse-on-surface pt-space-2xl pb-space-xl">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg pb-space-xl border-b border-primary-container">
          <div className="space-y-space-sm">
            <h3 className="font-headline-sm text-headline-sm text-on-primary">REVISTA 3 DE 3</h3>
            <p className="font-body-sm text-body-sm text-inverse-on-surface/75">
              Órgano digital de difusión editorial, económica y patrimonial de Tuxpan, Veracruz.
              Información estratégica para inversores, visitantes y ciudadanos.
            </p>
            <div className="pt-space-xs">
              <span className="font-label-sm text-label-sm text-secondary-container block tracking-widest uppercase">
                Puerto de Tuxpan · Golfo de México
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-title-md text-title-md text-secondary-container mb-space-sm uppercase tracking-wider">
              1. Turismo Costero
            </h4>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-inverse-on-surface/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('turismo')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Playas y Arrecifes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('turismo')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Gastronomía Huasteca
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('turismo')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Ruta del Río Tuxpan
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-title-md text-title-md text-secondary-container mb-space-sm uppercase tracking-wider">
              2. Ecosistema Negocios
            </h4>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-inverse-on-surface/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('negocios')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Comercio Marítimo y Logística
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('negocios')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Sector Energético e Industrial
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('negocios')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Directorio Empresarial Tuxpeño
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-title-md text-title-md text-secondary-container mb-space-sm uppercase tracking-wider">
              3. Bienes Raíces
            </h4>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-inverse-on-surface/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bienes-raices')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Desarrollos Frente al Mar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bienes-raices')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Inversión Ribereña y Lotes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bienes-raices')}
                  className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary text-left"
                >
                  Guía del Inversionista Veracruz
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-md font-label-md text-label-md text-inverse-on-surface/70">
            <span className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
                verified
              </span>
              WCAG 2.2 Nivel AA Aprobado
            </span>
            <span className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
                touch_app
              </span>
              Fitts &amp; Nielsen IHC Compatible
            </span>
            <span>Tuxpan, Ver. © 2025 Revista 3 de 3</span>
          </div>

          <div className="flex items-center gap-space-md font-label-md text-label-md text-inverse-on-surface/80">
            <button
              type="button"
              onClick={() => onOpenLegal('privacidad')}
              className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
            >
              Privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terminos')}
              className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
            >
              Términos Legales
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('contacto')}
              className="min-h-[44px] inline-flex items-center hover:text-secondary-fixed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
            >
              Contacto Editorial
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
