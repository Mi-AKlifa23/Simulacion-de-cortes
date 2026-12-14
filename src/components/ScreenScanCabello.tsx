import { useRef, useState } from 'react';
import { ClientProfile, HairDensity, HairScanData, HairTexture } from '../types';
import { CameraViewfinder } from './CameraViewfinder';

interface ScreenScanCabelloProps {
  client: ClientProfile;
  onBack: () => void;
  onComplete: (hair: HairScanData) => void;
}

const TEXTURES: HairTexture[] = ['Liso', 'Ondulado', 'Rizado'];
const DENSITIES: HairDensity[] = ['Baja', 'Media', 'Alta'];

export function ScreenScanCabello({
  client,
  onBack,
  onComplete,
}: ScreenScanCabelloProps) {
  const captureRef = useRef<(() => string | null) | null>(null);
  const [imageUrl, setImageUrl] = useState(client.hair.imageUrl);
  const [texture, setTexture] = useState<HairTexture>(client.hair.texture);
  const [density, setDensity] = useState<HairDensity>(client.hair.density);
  const [whorlDetected, setWhorlDetected] = useState<boolean>(
    client.hair.whorlDetected
  );

  const handleAnalyze = () => {
    const capturedUrl = captureRef.current?.() ?? imageUrl;
    onComplete({
      captured: true,
      imageUrl: capturedUrl,
      texture,
      density,
      whorlDetected,
    });
  };

  return (
    <div className="min-h-screen lg:min-h-0 max-w-md lg:max-w-5xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-6 lg:pb-12">
      {/* Contextual Task Header */}
      <header className="px-page-margin lg:px-8 pt-5 pb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver al escaneo lateral"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="text-center">
          <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            PASO 3 DE 3
          </p>
          <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Escaneo de cabello
          </h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container"
        >
          <span className="font-mono text-mono-sm whitespace-nowrap">2/3 OK</span>
        </span>
      </header>

      {/* 3-Step Progress Strip */}
      <div className="px-page-margin lg:px-8 pb-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="h-1.5 rounded-full bg-success" />
          <div className="h-1.5 rounded-full bg-success" />
          <div className="h-1.5 rounded-full bg-light-primary dark:bg-dark-primary" />
        </div>
      </div>

      {/* Main Camera Viewfinder */}
      <main className="px-page-margin lg:px-8 flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:gap-8 lg:items-start">
        <div className="lg:col-span-6">
          <CameraViewfinder
            sampleImageUrl={imageUrl}
            alt="Escaneo superior de textura capilar y coronilla"
            aspectClass="aspect-square"
            onCaptureDataUrl={setImageUrl}
            captureTriggerRef={captureRef}
            overlaySvg={
              <svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="150"
                  cy="145"
                  r="76"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  opacity="0.9"
                />
                {whorlDetected && (
                  <>
                    <circle
                      cx="172"
                      cy="128"
                      r="24"
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                    <path
                      d="M 164 128 A 8 8 0 1 1 174 136"
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                  </>
                )}
              </svg>
            }
            topOverlay={
              <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setWhorlDetected((w) => !w)}
                  role="status"
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full shadow-sm transition-colors ${
                    whorlDetected
                      ? 'bg-accent-container text-on-accent-container'
                      : 'bg-light-surface-container-lowest text-light-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-label-md"
                    aria-hidden="true"
                  >
                    cyclone
                  </span>
                  <span className="font-label text-label-sm whitespace-nowrap">
                    {whorlDetected ? 'Remolino detectado' : 'Sin remolino marcado'}
                  </span>
                </button>
              </div>
            }
          />
        </div>

        {/* Barber Quick Confirmation Chips */}
        <div className="lg:col-span-6">
          <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-xl p-4 lg:p-5 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Lectura capilar detectada
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Toca para ajustar
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Textura
                </span>
                <div className="flex items-center gap-1.5">
                  {TEXTURES.map((item) => {
                    const active = texture === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTexture(item)}
                        className={`min-h-[36px] px-3.5 py-1 rounded-full transition-colors ${
                          active
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                        }`}
                      >
                        <span className="font-label text-label-sm whitespace-nowrap">
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Densidad
                </span>
                <div className="flex items-center gap-1.5">
                  {DENSITIES.map((item) => {
                    const active = density === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setDensity(item)}
                        className={`min-h-[36px] px-3.5 py-1 rounded-full transition-colors ${
                          active
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                        }`}
                      >
                        <span className="font-label text-label-sm whitespace-nowrap">
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAnalyze}
              className="mt-1 w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                auto_awesome
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">
                Analizar y simular cortes
              </span>
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
