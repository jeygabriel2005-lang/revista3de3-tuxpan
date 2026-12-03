import { FormEvent, useEffect, useState } from 'react';
import { ActiveModal, TourismDestination, UserSession } from '../types/editorial';
import { ResilientImage } from './ResilientImage';

interface ModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onAuthSuccess: (session: UserSession) => void;
  savedDestinations: string[];
  onToggleSaveDestination: (id: string) => void;
}

export function Modals({
  modal,
  onClose,
  onAuthSuccess,
  savedDestinations,
  onToggleSaveDestination,
}: ModalsProps) {
  useEffect(() => {
    if (modal.type === 'none') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal.type, onClose]);

  if (modal.type === 'none') return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {modal.type === 'auth' && (
        <AuthModalContent
          initialMode={modal.mode}
          preselectedRole={modal.preselectedRole}
          onClose={onClose}
          onAuthSuccess={onAuthSuccess}
        />
      )}

      {modal.type === 'destination' && (
        <DestinationGuideContent
          destination={modal.destination}
          isSaved={savedDestinations.includes(modal.destination.id)}
          onToggleSave={() => onToggleSaveDestination(modal.destination.id)}
          onClose={onClose}
        />
      )}

      {modal.type === 'media-kit' && <MediaKitContent onClose={onClose} />}

      {modal.type === 'legal' && <LegalAndContactContent doc={modal.doc} onClose={onClose} />}
    </div>
  );
}

function AuthModalContent({
  initialMode,
  preselectedRole = 'ciudadano',
  onClose,
  onAuthSuccess,
}: {
  initialMode: 'login' | 'register';
  preselectedRole?: 'ciudadano' | 'inversionista';
  onClose: () => void;
  onAuthSuccess: (session: UserSession) => void;
}) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'ciudadano' | 'inversionista'>(preselectedRole);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const displayName =
      mode === 'register' && name.trim()
        ? name.trim()
        : email.split('@')[0] || 'Lector Tuxpan';
    onAuthSuccess({
      name: displayName,
      email: email.trim(),
      role,
    });
    onClose();
  };

  return (
    <div className="bg-surface-container-lowest w-full max-w-md rounded-xl shadow-2xl overflow-hidden border border-outline-variant/40">
      <div className="bg-primary text-on-primary p-space-md flex items-center justify-between">
        <div>
          <span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-widest block">
            Revista 3 de 3 · Tuxpan
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-primary">
            {mode === 'login' ? 'Acceso Editorial' : 'Registro Gratuito'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded hover:bg-primary-container text-inverse-on-surface"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-space-lg space-y-space-sm">
        <div className="flex bg-surface-container p-1 rounded-lg gap-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 min-h-[40px] rounded font-label-md text-label-md transition-colors ${
              mode === 'login'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 min-h-[40px] rounded font-label-md text-label-md transition-colors ${
              mode === 'register'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Crear Cuenta
          </button>
        </div>

        {mode === 'register' && (
          <div className="space-y-1">
            <label htmlFor="auth-name" className="block font-label-md text-label-md text-on-surface">
              Nombre Completo *
            </label>
            <input
              id="auth-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Sofía Hernández Morales"
              className="w-full min-h-[48px] px-3 bg-surface border border-outline-variant rounded focus:border-secondary focus:outline-none"
            />
          </div>
        )}

        <div className="space-y-1">
          <label htmlFor="auth-email" className="block font-label-md text-label-md text-on-surface">
            Correo Electrónico *
          </label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="lector@tuxpan.mx"
            className="w-full min-h-[48px] px-3 bg-surface border border-outline-variant rounded focus:border-secondary focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="auth-pass" className="block font-label-md text-label-md text-on-surface">
            Contraseña *
          </label>
          <input
            id="auth-pass"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            className="w-full min-h-[48px] px-3 bg-surface border border-outline-variant rounded focus:border-secondary focus:outline-none"
          />
        </div>

        {mode === 'register' && (
          <div className="space-y-1">
            <label className="block font-label-md text-label-md text-on-surface">
              Perfil de Lectura
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('ciudadano')}
                className={`min-h-[44px] px-3 rounded border font-label-md text-label-md transition-colors ${
                  role === 'ciudadano'
                    ? 'border-secondary bg-secondary/10 text-secondary font-bold'
                    : 'border-outline-variant text-on-surface-variant'
                }`}
              >
                Lector Ciudadano
              </button>
              <button
                type="button"
                onClick={() => setRole('inversionista')}
                className={`min-h-[44px] px-3 rounded border font-label-md text-label-md transition-colors ${
                  role === 'inversionista'
                    ? 'border-secondary bg-secondary/10 text-secondary font-bold'
                    : 'border-outline-variant text-on-surface-variant'
                }`}
              >
                Inversionista
              </button>
            </div>
          </div>
        )}

        <p className="font-body-sm text-body-sm text-on-surface-variant">
          La lectura editorial ciudadana en Tuxpan permanece 100% abierta y sin muros de pago.
        </p>

        <button
          type="submit"
          className="w-full min-h-[48px] bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg rounded transition-colors"
        >
          {mode === 'login' ? 'Ingresar a mi Cuenta' : 'Confirmar Registro Gratuito'}
        </button>
      </form>
    </div>
  );
}

function DestinationGuideContent({
  destination,
  isSaved,
  onToggleSave,
  onClose,
}: {
  destination: TourismDestination;
  isSaved: boolean;
  onToggleSave: () => void;
  onClose: () => void;
}) {
  return (
    <div className="bg-surface-container-lowest w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden border border-outline-variant/40 my-8">
      <div className="relative h-64 bg-surface-container">
        <ResilientImage
          src={destination.imageUrl}
          alt={destination.imageAlt}
          fallbackTitle={destination.title}
          fallbackIcon={destination.badgeIcon}
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar guía"
          className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full bg-primary/80 text-on-primary flex items-center justify-center hover:bg-primary"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="absolute bottom-4 left-6 right-6 text-on-primary">
          <span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-widest block">
            {destination.categoryLabel} · {destination.locationBadge}
          </span>
          <h2 className="font-headline-lg text-headline-md sm:text-headline-lg text-on-primary">
            {destination.title}
          </h2>
        </div>
      </div>

      <div className="p-space-lg space-y-space-md">
        <p className="font-body-lg text-body-lg text-on-surface leading-relaxed">
          {destination.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-lg">
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase block">
              Horario Sugerido
            </span>
            <span className="font-body-sm text-body-sm text-on-surface">
              {destination.guideSummary.schedule}
            </span>
          </div>
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase block">
              Duración &amp; Coordenadas
            </span>
            <span className="font-body-sm text-body-sm text-on-surface block">
              {destination.guideSummary.duration}
            </span>
            <span className="font-label-sm text-label-sm text-outline tabular-nums">
              {destination.guideSummary.coordinates}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-title-md text-title-md text-primary">
            Puntos Clave de la Expedición
          </h3>
          <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
            {destination.guideSummary.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                  check_circle
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-secondary-fixed/40 p-4 rounded-lg border border-secondary/20">
          <span className="font-label-sm text-label-sm text-on-secondary-fixed uppercase tracking-wider block mb-1">
            Recomendación Editorial
          </span>
          <p className="font-body-sm text-body-sm text-on-secondary-fixed">
            {destination.guideSummary.editorialTip}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-surface-container-highest">
          <div className="font-label-sm text-label-sm text-on-surface-variant">
            Inversión: <strong className="text-primary">{destination.costEstimate}</strong> ·{' '}
            {destination.accessibilityLabel}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSave}
              className={`min-h-[44px] px-4 rounded font-label-lg text-label-lg inline-flex items-center justify-center gap-1.5 transition-colors ${
                isSaved
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-surface-container-highest text-on-surface hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isSaved ? 'bookmark_added' : 'bookmark_add'}
              </span>
              <span>{isSaved ? 'Guardado en Ruta' : 'Guardar en Ruta'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 rounded bg-primary text-on-primary font-label-lg text-label-lg"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MediaKitContent({ onClose }: { onClose: () => void }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadSummary = () => {
    const content = [
      'REVISTA 3 DE 3 — MEDIA KIT CORPORATIVO 2025',
      'Edición Tuxpan, Veracruz · Golfo de México',
      '====================================================',
      '',
      '1. PERFIL DE AUDIENCIA CALIFICADA',
      '- 82% Tomadores de decisión C-Level, directores e inversionistas patrimoniales.',
      '- Distribución en salas ejecutivas de CDMX, Puebla, Querétaro, Monterrey y corredor Golfo.',
      '',
      '2. PILARES EDITORIALES',
      '- Turismo Costero y Ecoturismo (Isla de Lobos, Barra Norte, Tumilco).',
      '- Negocios e Inversión Portuaria (ASIPONA, gasoductos, agroindustria citrícola).',
      '- Bienes Raíces Ribereños y Desarrollo Urbano (Certeza registral RPPyC).',
      '',
      '3. FORMATOS DE PAUTA ESTRATÉGICA',
      '- Reportaje Institucional Certificado (Edición Digital + Impresa).',
      '- Ficha Técnica en Portafolio de Capital / Desarrollos Frente al Mar.',
      '- Patrocinio de Sección o Boletín Ejecutivo Semanal.',
      '',
      'Contacto Comercial: editorial@revista3de3tuxpan.mx',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Media_Kit_Revista_3_de_3_Tuxpan_2025.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div className="bg-surface-container-lowest w-full max-w-lg rounded-xl shadow-2xl overflow-hidden border border-outline-variant/40">
      <div className="bg-primary text-on-primary p-space-md flex items-center justify-between">
        <div>
          <span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-widest block">
            Documentación Comercial 2025
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-primary">
            Media Kit Corporativo Revista 3 de 3
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded hover:bg-primary-container text-inverse-on-surface"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="p-space-lg space-y-space-md">
        <div className="grid grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-lg">
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase block">
              Audiencia Ejecutiva
            </span>
            <span className="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
              82% C-Level
            </span>
          </div>
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase block">
              Cobertura Geográfica
            </span>
            <span className="font-title-md text-title-md text-primary font-bold">
              CDMX · Bajío · Golfo
            </span>
          </div>
        </div>

        <p className="font-body-md text-body-md text-on-surface-variant">
          Nuestro modelo editorial separa estrictamente el contenido periodístico independiente de
          los espacios de pauta corporativa e inmobiliaria certificada.
        </p>

        {downloaded && (
          <div
            role="status"
            className="p-3 rounded bg-secondary-fixed text-on-secondary-fixed font-body-sm flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
            <span>Dossier Media Kit 2025 descargado en su dispositivo.</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="flex-1 min-h-[48px] px-4 rounded bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Descargar Ficha Media Kit</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-4 rounded bg-surface-container-highest text-on-surface font-label-lg text-label-lg"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

function LegalAndContactContent({
  doc,
  onClose,
}: {
  doc: 'privacidad' | 'terminos' | 'contacto';
  onClose: () => void;
}) {
  const [sent, setSent] = useState(false);

  const titles = {
    privacidad: 'Aviso de Privacidad Integral',
    terminos: 'Términos Legales y Ética Editorial',
    contacto: 'Contacto Editorial & Solicitud de Pauta',
  };

  return (
    <div className="bg-surface-container-lowest w-full max-w-lg rounded-xl shadow-2xl overflow-hidden border border-outline-variant/40">
      <div className="bg-primary text-on-primary p-space-md flex items-center justify-between">
        <div>
          <span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-widest block">
            Revista 3 de 3 · Tuxpan, Ver.
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-primary">{titles[doc]}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded hover:bg-primary-container text-inverse-on-surface"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="p-space-lg space-y-space-md">
        {doc === 'privacidad' && (
          <div className="space-y-3 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            <p>
              Revista 3 de 3, con domicilio editorial en la ciudad y puerto de Tuxpan de Rodríguez
              Cano, Veracruz, protege sus datos personales conforme a la legislación mexicana vigente.
            </p>
            <p>
              La información proporcionada en formularios de contacto empresarial o asesoría
              notarial se utiliza exclusivamente para canalizar solicitudes hacia cámaras
              empresariales y fedatarios acreditados, sin venta ni cesión a terceros no autorizados.
            </p>
          </div>
        )}

        {doc === 'terminos' && (
          <div className="space-y-3 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            <p>
              Los indicadores portuarios, proyecciones de plusvalía y guías turísticas tienen fines
              informativos y de análisis territorial basados en fuentes oficiales (ASIPONA Tuxpan,
              SEDECOP e Instituto Catastral de Veracruz).
            </p>
            <p>
              Toda transacción inmobiliaria debe verificarse ante el Registro Público de la
              Propiedad y del Comercio (Tercera Zona Registral, Tuxpan) y protocolizarse ante
              Notario Público titulado.
            </p>
          </div>
        )}

        {doc === 'contacto' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-3"
          >
            <div className="space-y-1">
              <label htmlFor="contact-name" className="block font-label-md text-label-md text-on-surface">
                Nombre o Empresa *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Ej. Cámara Regional / Inversionista"
                className="w-full min-h-[44px] px-3 bg-surface border border-outline-variant rounded focus:border-secondary focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="contact-email" className="block font-label-md text-label-md text-on-surface">
                Correo Electrónico *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="contacto@empresa.mx"
                className="w-full min-h-[44px] px-3 bg-surface border border-outline-variant rounded focus:border-secondary focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="contact-msg" className="block font-label-md text-label-md text-on-surface">
                Motivo de Contacto o Pauta *
              </label>
              <textarea
                id="contact-msg"
                rows={3}
                required
                placeholder="Indique si solicita pauta comercial, información editorial o corrección de datos..."
                className="w-full p-3 bg-surface border border-outline-variant rounded focus:border-secondary focus:outline-none"
              />
            </div>
            {sent && (
              <div
                role="status"
                className="p-3 rounded bg-secondary-fixed text-on-secondary-fixed font-body-sm flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>Mensaje enviado al Consejo Editorial de Revista 3 de 3.</span>
              </div>
            )}
            <button
              type="submit"
              className="w-full min-h-[48px] bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg rounded transition-colors"
            >
              Enviar Mensaje Editorial
            </button>
          </form>
        )}

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 rounded bg-surface-container-highest text-on-surface font-label-md text-label-md"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
