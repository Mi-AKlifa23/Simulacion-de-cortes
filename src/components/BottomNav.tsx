import { ScreenId } from '../types';

interface BottomNavProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const isInicio = currentScreen === 'inicio';
  const isScanner =
    currentScreen === 'scan-frontal' ||
    currentScreen === 'scan-lateral' ||
    currentScreen === 'scan-cabello';
  const isCortes = currentScreen === 'diagnostico' || currentScreen === 'simulador';

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 inset-x-0 lg:hidden bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant dark:border-dark-outline-variant px-page-margin py-2 z-20"
    >
      <div className="max-w-md mx-auto grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          aria-current={isInicio ? 'page' : undefined}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-md transition-colors duration-150 ${
            isInicio
              ? 'text-light-primary dark:text-dark-primary'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-title-lg ${
              isInicio ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            home
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">Inicio</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('scan-frontal')}
          aria-current={isScanner ? 'page' : undefined}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-md transition-colors duration-150 ${
            isScanner
              ? 'text-light-primary dark:text-dark-primary'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-title-lg ${
              isScanner ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            center_focus_strong
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">Escáner</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('diagnostico')}
          aria-current={isCortes ? 'page' : undefined}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-md transition-colors duration-150 ${
            isCortes
              ? 'text-light-primary dark:text-dark-primary'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-title-lg ${
              isCortes ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            style
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">Cortes</span>
        </button>
      </div>
    </nav>
  );
}
