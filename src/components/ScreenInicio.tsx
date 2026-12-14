import { useState } from 'react';
import { formatHairSummary } from '../data/visagismData';
import { BarberSettings, ClientProfile } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface ScreenInicioProps {
  settings: BarberSettings;
  clients: ClientProfile[];
  onStartNewScan: () => void;
  onSelectClient: (client: ClientProfile) => void;
  onOpenSettings: () => void;
}

type FilterMode = 'all' | 'diagnosed' | 'simulated' | 'pending';

export function ScreenInicio({
  settings,
  clients,
  onStartNewScan,
  onSelectClient,
  onOpenSettings,
}: ScreenInicioProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const filteredClients =
    filter === 'all' ? clients : clients.filter((c) => c.status === filter);

  return (
    <div className="min-h-screen lg:min-h-0 max-w-md lg:max-w-5xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-24 lg:pb-12">
      <div>
        {/* Mobile & Tablet Top App Shell Header (Matches Stitch InicioBarbero) */}
        <header className="px-page-margin lg:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                content_cut
              </span>
            </div>
            <div>
              <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Navaja &amp; Trazo
              </h1>
              <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {settings.barberName} · {settings.chairNumber}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Ajustes de barbería"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              tune
            </span>
          </button>
        </header>

        <main className="px-page-margin lg:px-8 flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
          {/* Hero New Analysis Card */}
          <section className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-xl p-5 shadow-sm flex flex-col gap-4">
            <header className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-lg-mobile text-light-on-primary text-balance">
                  Nuevo análisis de visagismo
                </h2>
                <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                  Escanea rostro, cráneo y cabello en 3 pasos para simular los mejores cortes.
                </p>
              </div>
            </header>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-light-primary-container rounded-md p-2.5 flex flex-col items-center gap-1 text-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  face
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">1. Rostro</span>
              </div>
              <div className="bg-light-primary-container rounded-md p-2.5 flex flex-col items-center gap-1 text-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  account_circle
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">2. Cabeza</span>
              </div>
              <div className="bg-light-primary-container rounded-md p-2.5 flex flex-col items-center gap-1 text-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  texture
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">3. Cabello</span>
              </div>
            </div>

            <footer className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={onStartNewScan}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  center_focus_strong
                </span>
                <span className="font-label text-label-lg whitespace-nowrap">
                  Iniciar escaneo
                </span>
              </button>
            </footer>
          </section>

          {/* Recent Client Sessions */}
          <section className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Consultas de hoy
              </h2>
              <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {filteredClients.length}{' '}
                {filteredClients.length === 1 ? 'cliente' : 'clientes'}
              </span>
            </div>

            {/* Interactive filter segmented bar on desktop or when > 3 clients */}
            <div className="flex items-center gap-1 p-1 bg-light-surface-container dark:bg-dark-surface-container rounded-lg">
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'diagnosed', label: 'Diagnosticados' },
                  { id: 'simulated', label: 'Simulados' },
                  { id: 'pending', label: 'Pendientes' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`flex-1 min-h-[36px] px-2.5 py-1.5 text-label-sm rounded-md transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-sm'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filteredClients.length === 0 ? (
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-6 text-center">
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No hay clientes en esta categoría hoy.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredClients.map((client) => {
                  const subtitle = formatHairSummary(
                    client.frontal.faceShape,
                    client.hair.texture,
                    client.hair.density
                  );

                  return (
                    <button
                      key={client.id}
                      type="button"
                      onClick={() => onSelectClient(client)}
                      className="w-full text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ImageWithFallback
                          src={client.frontal.imageUrl}
                          alt={client.name}
                          className="w-12 h-12 rounded-md object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                              {client.name}
                            </h3>

                            {client.status === 'diagnosed' && (
                              <span
                                role="status"
                                className="inline-flex items-center px-2 py-0.5 rounded-full bg-accent-container text-on-accent-container"
                              >
                                <span className="font-mono text-mono-sm tabular-nums whitespace-nowrap">
                                  {client.topMatchPercent ?? 96}% match
                                </span>
                              </span>
                            )}

                            {client.status === 'simulated' && (
                              <span
                                role="status"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container"
                              >
                                <span className="font-label text-label-sm whitespace-nowrap">
                                  Simulado
                                </span>
                              </span>
                            )}

                            {client.status === 'pending' && (
                              <span
                                role="status"
                                className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container"
                              >
                                <span className="font-label text-label-sm whitespace-nowrap">
                                  Pendiente
                                </span>
                              </span>
                            )}
                          </div>
                          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                            {subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        className="material-symbols-outlined text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
