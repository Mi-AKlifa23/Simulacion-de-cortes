import { useState } from 'react';
import { ClientProfile } from '../types';

interface NewClientModalProps {
  open: boolean;
  pendingClients: ClientProfile[];
  onClose: () => void;
  onCreateAndScan: (name: string) => void;
  onSelectExisting: (clientId: string) => void;
}

export function NewClientModal({
  open,
  pendingClients,
  onClose,
  onCreateAndScan,
  onSelectExisting,
}: NewClientModalProps) {
  const [name, setName] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim() || 'Cliente Nuevo';
    setName('');
    onCreateAndScan(trimmed);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-client-title"
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-3xl sm:rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-xl">
        <div className="w-10 h-1.5 bg-light-outline-variant dark:bg-dark-outline-variant rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-center justify-between gap-3 mb-4">
          <h2
            id="new-client-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Iniciar nuevo escaneo
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="new-client-name"
              className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Nombre del cliente
            </label>
            <input
              id="new-client-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Diego Navarro"
              autoFocus
              className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              center_focus_strong
            </span>
            <span className="font-label text-label-lg">Comenzar Paso 1: Rostro</span>
          </button>
        </form>

        {pendingClients.length > 0 && (
          <div className="mt-5 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              O continuar con consulta pendiente
            </p>
            <div className="flex flex-col gap-2">
              {pendingClients.map((client) => (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => onSelectExisting(client.id)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between text-left hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <span className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {client.name}
                  </span>
                  <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                    Escanear ahora
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
