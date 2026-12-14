import { BarberSettings, ScreenId } from '../types';

interface DesktopStudioBarProps {
  currentScreen: ScreenId;
  settings: BarberSettings;
  onNavigate: (screen: ScreenId) => void;
  onOpenNewScan: () => void;
  onOpenSettings: () => void;
}

export function DesktopStudioBar({
  currentScreen,
  onNavigate,
  onOpenNewScan,
}: DesktopStudioBarProps) {
  const isInicio = currentScreen === 'inicio';
  const isScanner =
    currentScreen === 'scan-frontal' ||
    currentScreen === 'scan-lateral' ||
    currentScreen === 'scan-cabello';
  const isCortes = currentScreen === 'diagnostico' || currentScreen === 'simulador';

  return (
    <header className="hidden lg:flex items-center justify-between gap-8 px-8 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
      <button
        type="button"
        onClick={() => onNavigate('inicio')}
        className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
      >
        Navaja &amp; Trazo
      </button>

      <nav aria-label="Navegación principal de escritorio" className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className={`text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
            isInicio
              ? 'border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary'
              : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
          }`}
        >
          Inicio
        </button>
        <button
          type="button"
          onClick={() => onNavigate('scan-frontal')}
          className={`text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
            isScanner
              ? 'border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary'
              : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
          }`}
        >
          Escáner
        </button>
        <button
          type="button"
          onClick={() => onNavigate('diagnostico')}
          className={`text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
            isCortes
              ? 'border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary'
              : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
          }`}
        >
          Cortes
        </button>
      </nav>

      <button
        type="button"
        onClick={onOpenNewScan}
        className="px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
      >
        Nuevo escaneo
      </button>
    </header>
  );
}
