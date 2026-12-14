import { useRef, useState } from 'react';
import { computeFaceShape } from '../data/visagismData';
import { ClientProfile, FrontalScanData } from '../types';
import { CameraViewfinder } from './CameraViewfinder';

interface ScreenScanFrontalProps {
  client: ClientProfile;
  onBack: () => void;
  onComplete: (frontal: FrontalScanData) => void;
}

export function ScreenScanFrontal({
  client,
  onBack,
  onComplete,
}: ScreenScanFrontalProps) {
  const captureRef = useRef<(() => string | null) | null>(null);
  const [imageUrl, setImageUrl] = useState(client.frontal.imageUrl);
  const [foreheadCm, setForeheadCm] = useState(client.frontal.foreheadCm);
  const [cheekboneCm, setCheekboneCm] = useState(client.frontal.cheekboneCm);
  const [jawCm, setJawCm] = useState(client.frontal.jawCm);

  const handleCapture = () => {
    const capturedUrl = captureRef.current?.() ?? imageUrl;
    const { faceShape, ratio } = computeFaceShape(foreheadCm, cheekboneCm, jawCm);
    onComplete({
      captured: true,
      imageUrl: capturedUrl,
      foreheadCm,
      cheekboneCm,
      jawCm,
      tiltDeg: 0,
      faceShape,
      ratio,
    });
  };

  return (
    <div className="min-h-screen lg:min-h-0 max-w-md lg:max-w-5xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-6 lg:pb-12">
      {/* Contextual Task Header */}
      <header className="px-page-margin lg:px-8 pt-5 pb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver al inicio"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="text-center">
          <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            PASO 1 DE 3
          </p>
          <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Escaneo frontal
          </h1>
        </div>

        <div className="w-11 h-11 flex items-center justify-center">
          <span
            role="status"
            aria-label="Cámara activa"
            className="inline-block w-2.5 h-2.5 rounded-full bg-success"
          />
        </div>
      </header>

      {/* 3-Step Progress Strip */}
      <div className="px-page-margin lg:px-8 pb-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="h-1.5 rounded-full bg-light-primary dark:bg-dark-primary" />
          <div className="h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          <div className="h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high" />
        </div>
      </div>

      {/* Main Camera Viewfinder + Desktop Right Panel */}
      <main className="px-page-margin lg:px-8 flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:gap-8 lg:items-start">
        <div className="lg:col-span-6">
          <CameraViewfinder
            sampleImageUrl={imageUrl}
            alt={`Vista frontal del cliente ${client.name} en cámara`}
            aspectClass="aspect-[3/4]"
            onCaptureDataUrl={setImageUrl}
            captureTriggerRef={captureRef}
            overlaySvg={
              <svg
                viewBox="0 0 300 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <ellipse
                  cx="150"
                  cy="190"
                  rx="82"
                  ry="114"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  opacity="0.9"
                />
                <line
                  x1="88"
                  y1="138"
                  x2="212"
                  y2="138"
                  stroke="#D97706"
                  strokeWidth="1.5"
                  opacity="0.9"
                />
                <line
                  x1="72"
                  y1="192"
                  x2="228"
                  y2="192"
                  stroke="#D97706"
                  strokeWidth="2"
                />
                <line
                  x1="98"
                  y1="252"
                  x2="202"
                  y2="252"
                  stroke="#D97706"
                  strokeWidth="1.5"
                  opacity="0.9"
                />
                <circle cx="72" cy="192" r="4" fill="#D97706" />
                <circle cx="228" cy="192" r="4" fill="#D97706" />
              </svg>
            }
            topOverlay={
              <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container shadow-sm"
                >
                  <span
                    className="material-symbols-outlined text-label-md"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-label text-label-sm whitespace-nowrap">
                    Rostro centrado
                  </span>
                </span>
                <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-light-inverse-surface text-light-inverse-on-surface tabular-nums whitespace-nowrap">
                  0° inclinación
                </span>
              </div>
            }
            bottomOverlay={
              <div className="absolute bottom-3 inset-x-3 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-3 border border-light-outline-variant dark:border-dark-outline-variant shadow-sm grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Frente
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {foreheadCm.toFixed(1)} cm
                  </p>
                </div>
                <div className="border-x border-light-outline-variant dark:border-dark-outline-variant">
                  <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Pómulos
                  </p>
                  <p className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                    {cheekboneCm.toFixed(1)} cm
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Mandíbula
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {jawCm.toFixed(1)} cm
                  </p>
                </div>
              </div>
            }
          />
        </div>

        {/* Instruction & Primary Capture Action */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-xl p-4 lg:p-5 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Cliente: <strong className="text-light-on-surface dark:text-dark-on-surface">{client.name}</strong>
              </span>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                {computeFaceShape(foreheadCm, cheekboneCm, jawCm).faceShape}
              </span>
            </div>

            <div className="flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              >
                info
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Pide al cliente mirar al frente con el mentón nivelado y despeja la frente para medir el contorno facial.
              </p>
            </div>

            {/* Optional quick biometric calibration */}
            <details className="group rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3">
              <summary className="cursor-pointer font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-none flex items-center justify-between">
                <span>Ajuste manual de medidas</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  tune
                </span>
              </summary>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <label className="flex flex-col gap-1 text-center">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Frente (cm)
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    min="9"
                    max="18"
                    value={foreheadCm}
                    onChange={(e) => setForeheadCm(Number(e.target.value) || 12.4)}
                    className="w-full px-2 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-mono-md text-center tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-center">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Pómulos (cm)
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    min="10"
                    max="19"
                    value={cheekboneCm}
                    onChange={(e) => setCheekboneCm(Number(e.target.value) || 14.2)}
                    className="w-full px-2 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-mono-md text-center tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-center">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Mandíbula (cm)
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    min="8"
                    max="17"
                    value={jawCm}
                    onChange={(e) => setJawCm(Number(e.target.value) || 11.1)}
                    className="w-full px-2 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-mono-md text-center tabular-nums"
                  />
                </label>
              </div>
            </details>

            <button
              type="button"
              onClick={handleCapture}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                photo_camera
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">
                Capturar rostro frontal
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
