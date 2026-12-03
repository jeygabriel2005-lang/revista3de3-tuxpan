import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Modals } from './components/Modals';
import { BienesRaicesPage } from './pages/BienesRaicesPage';
import { InicioPage } from './pages/InicioPage';
import { NegociosPage } from './pages/NegociosPage';
import { TurismoPage } from './pages/TurismoPage';
import {
  AccessibilityState,
  ActiveModal,
  PageRoute,
  UserSession,
} from './types/editorial';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('inicio');
  const [accessibility, setAccessibility] = useState<AccessibilityState>({
    highContrast: false,
    textScale: 'normal',
    easyReading: false,
  });
  const [user, setUser] = useState<UserSession | null>(null);
  const [savedDestinations, setSavedDestinations] = useState<string[]>([]);
  const [activeModal, setActiveModal] = useState<ActiveModal>({ type: 'none' });

  // Sync accessibility classes onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('high-contrast', accessibility.highContrast);
    root.classList.toggle('easy-reading', accessibility.easyReading);
    root.classList.remove('text-scale-lg', 'text-scale-xl');
    if (accessibility.textScale === 'lg') root.classList.add('text-scale-lg');
    if (accessibility.textScale === 'xl') root.classList.add('text-scale-xl');
  }, [accessibility]);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleContrast = () => {
    setAccessibility((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const handleCycleTextScale = () => {
    setAccessibility((prev) => ({
      ...prev,
      textScale:
        prev.textScale === 'normal'
          ? 'lg'
          : prev.textScale === 'lg'
            ? 'xl'
            : 'normal',
    }));
  };

  const handleToggleEasyReading = () => {
    setAccessibility((prev) => ({ ...prev, easyReading: !prev.easyReading }));
  };

  const handleToggleSaveDestination = (id: string) => {
    setSavedDestinations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        accessibility={accessibility}
        onToggleContrast={handleToggleContrast}
        onCycleTextScale={handleCycleTextScale}
        onToggleEasyReading={handleToggleEasyReading}
        user={user}
        onOpenAuth={(mode) => setActiveModal({ type: 'auth', mode })}
        onLogout={() => setUser(null)}
      />

      <main className="w-full pt-[116px] bg-surface flex-1">
        {activeRoute === 'inicio' && (
          <InicioPage
            onNavigate={handleNavigate}
            onOpenCitizenRegister={() =>
              setActiveModal({
                type: 'auth',
                mode: 'register',
                preselectedRole: 'ciudadano',
              })
            }
            onOpenMediaKit={() => setActiveModal({ type: 'media-kit' })}
            onOpenContact={() => setActiveModal({ type: 'legal', doc: 'contacto' })}
          />
        )}

        {activeRoute === 'turismo' && (
          <TurismoPage
            onSelectDestination={(destination) =>
              setActiveModal({ type: 'destination', destination })
            }
            savedDestinations={savedDestinations}
          />
        )}

        {activeRoute === 'negocios' && <NegociosPage />}

        {activeRoute === 'bienes-raices' && <BienesRaicesPage />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={(doc) => setActiveModal({ type: 'legal', doc })}
      />

      <Modals
        modal={activeModal}
        onClose={() => setActiveModal({ type: 'none' })}
        onAuthSuccess={(session) => setUser(session)}
        savedDestinations={savedDestinations}
        onToggleSaveDestination={handleToggleSaveDestination}
      />
    </div>
  );
}
