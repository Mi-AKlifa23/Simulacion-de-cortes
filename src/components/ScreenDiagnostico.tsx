import { rankHaircutsForClient } from '../data/visagismData';
import { ClientProfile, HaircutOption } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface ScreenDiagnosticoProps {
  client: ClientProfile;
  onRescan: () => void;
  onSelectCut: (cutId: HaircutOption['id']) => void;
}

export function ScreenDiagnostico({
  client,
  onRescan,
  onSelectCut,
}: ScreenDiagnosticoProps) {
  const rankedCuts = rankHaircutsForClient(client);
  const firstName = client.name.split(' ')[0] || client.name;
  const densityLabel = client.hair.density.toLowerCase();

  return (
    <div className="min-h-screen lg:min-h-0 max-w-md lg:max-w-5xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-24 lg:pb-12">
      <div>
        {/* Top App Shell Header (Matches Stitch DiagnosticoCortes) */}
        <header className="px-page-margin lg:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                content_cut
              </span>
            </div>
            <div>
              <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {client.name}
              </h1>
              <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Diagnóstico completo · 3 escaneos
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRescan}
            aria-label="Nuevo escaneo"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              refresh
            </span>
          </button>
        </header>

        <main className="px-page-margin lg:px-8 flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
          {/* Combined Biometric Summary */}
          <section className="lg:col-span-5 bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-xl p-4 border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Perfil biométrico
              </h2>
              <span
                role="status"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container"
              >
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">
                  Listo para simular
                </span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-3 border border-light-outline-variant dark:border-dark-outline-variant">
                <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Rostro
                </p>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                  {client.frontal.faceShape}
                </p>
                <p className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                  {client.frontal.ratio}
                </p>
              </div>

              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-3 border border-light-outline-variant dark:border-dark-outline-variant">
                <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Cabeza
                </p>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                  {client.lateral.cranialShape}
                </p>
                <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {client.lateral.gonialAngleDeg}° perfil
                </p>
              </div>

              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-3 border border-light-outline-variant dark:border-dark-outline-variant">
                <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Cabello
                </p>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                  {client.hair.texture}
                </p>
                <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Dens. {densityLabel}
                </p>
              </div>
            </div>

            {/* Desktop captured angles strip */}
            <div className="hidden lg:grid grid-cols-3 gap-2 pt-1">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant aspect-[3/4]">
                <ImageWithFallback
                  src={client.frontal.imageUrl}
                  alt="Escaneo frontal"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant aspect-[3/4]">
                <ImageWithFallback
                  src={client.lateral.imageUrl}
                  alt="Escaneo lateral"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant aspect-[3/4]">
                <ImageWithFallback
                  src={client.hair.imageUrl}
                  alt="Escaneo capilar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* Recommended Haircuts Ranked by Compatibility */}
          <section className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Mejores cortes para {firstName}
              </h2>
              <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {rankedCuts.length} opciones
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {rankedCuts.map((cut, index) => {
                const isTop = index === 0;
                const isHighBadge = cut.matchPercent >= 90;

                return (
                  <article
                    key={cut.id}
                    className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-sm flex flex-col gap-3"
                  >
                    <div className="flex gap-3 items-start">
                      <ImageWithFallback
                        src={cut.imageUrl}
                        alt={cut.title}
                        fallbackIcon="content_cut"
                        className="w-24 h-28 rounded-md object-cover shrink-0"
                      />

                      <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                            {cut.title}
                          </h3>
                          <span
                            role="status"
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full shrink-0 ${
                              isHighBadge
                                ? 'bg-accent-container text-on-accent-container'
                                : 'bg-light-secondary-container text-light-on-secondary-container'
                            }`}
                          >
                            <span className="font-mono text-mono-sm tabular-nums whitespace-nowrap">
                              {cut.matchPercent}%
                            </span>
                          </span>
                        </div>

                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                          {cut.personalizedReason}
                        </p>
                      </div>
                    </div>

                    <footer className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {cut.footerTag}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectCut(cut.id)}
                        className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                          isTop
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high'
                        }`}
                      >
                        <span className="font-label text-label-md">Ver cómo queda</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
