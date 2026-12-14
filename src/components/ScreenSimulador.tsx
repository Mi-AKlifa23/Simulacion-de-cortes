import { useState } from 'react';
import { rankHaircutsForClient } from '../data/visagismData';
import { ClientProfile, HaircutOption } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface ScreenSimuladorProps {
  client: ClientProfile;
  initialCutId: HaircutOption['id'];
  onBack: () => void;
  onSaveCut: (cutId: HaircutOption['id']) => void;
}

type SimulatorTab = 'frontal' | 'lateral' | 'comparar';

export function ScreenSimulador({
  client,
  initialCutId,
  onBack,
  onSaveCut,
}: ScreenSimuladorProps) {
  const rankedCuts = rankHaircutsForClient(client);
  const [selectedCutId, setSelectedCutId] = useState<HaircutOption['id']>(
    initialCutId
  );
  const [activeTab, setActiveTab] = useState<SimulatorTab>('frontal');

  const selectedCut =
    rankedCuts.find((c) => c.id === selectedCutId) ?? rankedCuts[0];
  const firstName = client.name.split(' ')[0] || client.name;

  return (
    <div className="min-h-screen lg:min-h-0 max-w-md lg:max-w-5xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-6 lg:pb-12">
      {/* Contextual Task Header */}
      <header className="px-page-margin lg:px-8 pt-5 pb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver a resultados"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors shrink-0"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="text-center min-w-0">
          <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {client.name} · Simulador
          </p>
          <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
            {selectedCut.title}
          </h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent-container text-on-accent-container shrink-0"
        >
          <span className="font-mono text-mono-sm tabular-nums whitespace-nowrap">
            {selectedCut.matchPercent}%
          </span>
        </span>
      </header>

      <main className="px-page-margin lg:px-8 flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:gap-8 lg:items-start">
        {/* Angle & Before/After Tabs + Preview Viewport */}
        <div className="lg:col-span-6 w-full flex flex-col gap-3">
          <div
            role="tablist"
            aria-label="Ángulos de simulación"
            className="grid grid-cols-3 gap-1 p-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'frontal'}
              onClick={() => setActiveTab('frontal')}
              className={`min-h-[40px] px-3 py-2 rounded-full transition-colors whitespace-nowrap ${
                activeTab === 'frontal'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <span className="font-label text-label-md">Simulación</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lateral'}
              onClick={() => setActiveTab('lateral')}
              className={`min-h-[40px] px-3 py-2 rounded-full transition-colors whitespace-nowrap ${
                activeTab === 'lateral'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <span className="font-label text-label-md">Perfil</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'comparar'}
              onClick={() => setActiveTab('comparar')}
              className={`min-h-[40px] px-3 py-2 rounded-full transition-colors whitespace-nowrap ${
                activeTab === 'comparar'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <span className="font-label text-label-md">Antes / Después</span>
            </button>
          </div>

          {/* Panel 1: Main Cut Preview */}
          {activeTab === 'frontal' && (
            <div role="tabpanel" className="relative rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-highest dark:bg-dark-surface-container-highest aspect-[3/4]">
              <ImageWithFallback
                src={selectedCut.imageUrl}
                alt={`Vista previa de ${selectedCut.title} en ${client.name}`}
                fallbackIcon="content_cut"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 inset-x-3 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-3 border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Guía técnica para barbero
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                    {selectedCut.recipe}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  content_cut
                </span>
              </div>
            </div>
          )}

          {/* Panel 2: Side Profile Reference */}
          {activeTab === 'lateral' && (
            <div role="tabpanel" className="relative rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-highest dark:bg-dark-surface-container-highest aspect-[3/4]">
              <ImageWithFallback
                src={client.lateral.imageUrl}
                alt="Perfil lateral con guía de degradado"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 inset-x-3 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-3 border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
                <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Línea de degradado recomendada
                </p>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {selectedCut.profileLineNote}
                </p>
              </div>
            </div>
          )}

          {/* Panel 3: Before / After Comparison */}
          {activeTab === 'comparar' && (
            <div role="tabpanel" className="grid grid-cols-2 gap-2">
              <div className="relative rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant aspect-[3/4]">
                <ImageWithFallback
                  src={client.frontal.imageUrl}
                  alt="Estado actual antes del corte"
                  className="w-full h-full object-cover"
                />
                <span className="font-label text-label-sm absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-light-inverse-surface text-light-inverse-on-surface">
                  Antes
                </span>
              </div>

              <div className="relative rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant aspect-[3/4]">
                <ImageWithFallback
                  src={selectedCut.imageUrl}
                  alt="Simulación después del corte"
                  fallbackIcon="content_cut"
                  className="w-full h-full object-cover"
                />
                <span className="font-label text-label-sm absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary">
                  Después
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Haircut Switcher Carousel + Technical Summary + Save CTA */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <section className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Probar otro corte recomendado
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Toca para cambiar
              </span>
            </div>

            <div className="grid grid-cols-4 lg:grid-cols-2 gap-2 lg:gap-3">
              {rankedCuts.map((cut) => {
                const isSelected = cut.id === selectedCut.id;
                return (
                  <button
                    key={cut.id}
                    type="button"
                    onClick={() => setSelectedCutId(cut.id)}
                    className={`flex flex-col lg:flex-row items-center gap-1.5 lg:gap-3 p-1.5 lg:p-2.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-left transition-all ${
                      isSelected
                        ? 'border-2 border-light-primary dark:border-dark-primary shadow-sm'
                        : 'border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
                    }`}
                  >
                    <ImageWithFallback
                      src={cut.imageUrl}
                      alt={cut.title}
                      fallbackIcon="content_cut"
                      className="w-full lg:w-14 aspect-square rounded-sm object-cover shrink-0"
                    />
                    <div className="min-w-0 w-full">
                      <span
                        className={`block font-label text-label-sm truncate ${
                          isSelected
                            ? 'text-light-on-surface dark:text-dark-on-surface font-semibold'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {cut.shortLabel} {cut.matchPercent}%
                      </span>
                      <span className="hidden lg:block font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {cut.footerTag}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Desktop technical justification summary */}
          <section className="hidden lg:flex flex-col gap-2 bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-xl p-4 border border-light-outline-variant dark:border-dark-outline-variant">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Compatibilidad con {firstName}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {selectedCut.personalizedReason}
            </p>
            <p className="font-mono text-mono-sm text-light-primary dark:text-dark-primary pt-1">
              {selectedCut.profileLineNote}
            </p>
          </section>

          {/* Save to Client Profile CTA */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onSaveCut(selectedCut.id)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                bookmark_added
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">
                Guardar corte en ficha de {firstName}
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
