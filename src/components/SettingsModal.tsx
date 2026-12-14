import { useState } from 'react';
import { BarberSettings } from '../types';

interface SettingsModalProps {
  open: boolean;
  settings: BarberSettings;
  onClose: () => void;
  onSave: (next: BarberSettings) => void;
  onResetDemo: () => void;
}

export function SettingsModal({
  open,
  settings,
  onClose,
  onSave,
  onResetDemo,
}: SettingsModalProps) {
  const [barberName, setBarberName] = useState(settings.barberName);
  const [chairNumber, setChairNumber] = useState(settings.chairNumber);
  const [theme, setTheme] = useState<'light' | 'dark'>(settings.theme);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      barberName: barberName.trim() || 'Carlos Méndez',
      chairNumber: chairNumber.trim() || 'Sillón 2',
      theme,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-3xl sm:rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-xl">
        <div className="w-10 h-1.5 bg-light-outline-variant dark:bg-dark-outline-variant rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-center justify-between gap-3 mb-5">
          <h2
            id="settings-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Ajustes de barbería
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ajustes"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="barber-name-input"
              className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Nombre del barbero
            </label>
            <input
              id="barber-name-input"
              type="text"
              value={barberName}
              onChange={(e) => setBarberName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
              placeholder="Carlos Méndez"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="chair-number-input"
              className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Estación o sillón
            </label>
            <input
              id="chair-number-input"
              type="text"
              value={chairNumber}
              onChange={(e) => setChairNumber(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
              placeholder="Sillón 2"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Apariencia
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`min-h-[44px] flex items-center justify-center gap-2 rounded-md text-label-md transition-colors ${
                  theme === 'light'
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  light_mode
                </span>
                <span>Claro</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`min-h-[44px] flex items-center justify-center gap-2 rounded-md text-label-md transition-colors ${
                  theme === 'dark'
                    ? 'bg-dark-surface-container-high text-dark-on-surface shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  dark_mode
                </span>
                <span>Oscuro</span>
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="submit"
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors"
            >
              <span className="font-label text-label-lg">Guardar cambios</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onResetDemo();
                onClose();
              }}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container text-label-md"
            >
              <span>Restaurar clientes de ejemplo</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
