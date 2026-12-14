import { useRef, useState } from 'react';
import { ClientProfile, CranialShape, LateralScanData, OcciputType } from '../types';
import { CameraViewfinder } from './CameraViewfinder';

interface ScreenScanLateralProps {
  client: ClientProfile;
  onBack: () => void;
  onComplete: (lateral: LateralScanData) => void;
}

export function ScreenScanLateral({
  client,
  onBack,
  onComplete,
}: ScreenScanLateralProps) {
  const captureRef = useRef<(() => string | null) | null>(null);
  const [imageUrl, setImageUrl] = useState(client.lateral.imageUrl);
  const [cranialShape, setCranialShape] = useState<CranialShape>(
    client.lateral.cranialShape
  );
  const [occiput, setOcciput] = useState<OcciputType>(client.lateral.occiput);
  const [gonialAngleDeg, setGonialAngleDeg] = useState(
    client.lateral.gonialAngleDeg
  );

  const handleCapture = () => {
    const capturedUrl = captureRef.current?.() ?? imageUrl;
    onComplete({
      captured: true,
      imageUrl: capturedUrl,
      cranialLengthCm: client.lateral.cranialLengthCm,
      cranialShape,
      occiput,
      gonialAngleDeg,
    });
  };

  return (
    <div className="min-h-screen lg:min-h-0 max-w-md lg:max-w-5xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-6 lg:pb-12">
      {/* Contextual Task Header */}
      <header className="px-page-margin lg:px-8 pt-5 pb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver al escaneo frontal"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="text-center">
          <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            PASO 2 DE 3
          </p>
          <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Escaneo lateral
          </h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container"
        >
          <span className="font-mono text-mono-sm whitespace-nowrap">1/3 OK</span>
        </span>
      </header>

      {/* 3-Step Progress Strip */}
      <div className="px-page-margin lg:px-8 pb-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="h-1.5 rounded-full bg-success" />
          <div className="h-1.5 rounded-full bg-light-primary dark:bg-dark-primary" />
          <div className="h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high" />
        </div>
      </div>

      <main className="px-page-margin lg:px-8 flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:gap-8 lg:items-start">
        <div className="lg:col-span-6">
          <CameraViewfinder
            sampleImageUrl={imageUrl}
            alt={`Perfil lateral del cliente ${client.name}`}
            aspectClass="aspect-[3/4]"
            onCaptureDataUrl={setImageUrl}
            captureTriggerRef={captureRef}
            overlaySvg={
              <svg
                viewBox="0 0 300 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M 105 90 Q 175 65 215 135 Q 235 190 210 245"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  opacity="0.9"
                />
                <line
                  x1="90"
                  y1="220"
                  x2="215"
                  y2="220"
                  stroke="#D97706"
                  strokeWidth="2"
                />
                <line
                  x1="145"
                  y1="275"
                  x2="185"
                  y2="235"
                  stroke="#D97706"
                  strokeWidth="2"
                />
                <circle cx="215" cy="220" r="4" fill="#D97706" />
                <circle cx="90" cy="220" r="4" fill="#D97706" />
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
                    Perfil a 90°
                  </span>
                </span>
                <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-light-inverse-surface text-light-inverse-on-surface tabular-nums whitespace-nowrap">
                  Cráneo {client.lateral.cranialLengthCm.toFixed(1)} cm
                </span>
              </div>
            }
            bottomOverlay={
              <div className="absolute bottom-3 inset-x-3 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-3 border border-light-outline-variant dark:border-dark-outline-variant shadow-sm grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Cráneo
                  </p>
                  <p className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                    {cranialShape}
                  </p>
                </div>
                <div className="border-x border-light-outline-variant dark:border-dark-outline-variant">
                  <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Occipucio
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                    {occiput}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Ángulo gonial
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {gonialAngleDeg}°
                  </p>
                </div>
              </div>
            }
          />
        </div>

        {/* Instruction & Primary Capture Action */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-xl p-4 lg:p-5 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-4">
            <div className="flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              >
                360
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Gira la silla 90° para evaluar la curvatura occipital y decidir la altura ideal del degradado lateral.
              </p>
            </div>

            <details className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3">
              <summary className="cursor-pointer font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-none flex items-center justify-between">
                <span>Ajustar lectura craneal</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  tune
                </span>
              </summary>
              <div className="mt-3 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Cráneo
                  </span>
                  <div className="flex gap-1.5">
                    {(['Mesocéfalo', 'Braquicéfalo', 'Dolicocéfalo'] as CranialShape[]).map(
                      (shape) => (
                        <button
                          key={shape}
                          type="button"
                          onClick={() => setCranialShape(shape)}
                          className={`px-2.5 py-1 rounded-full text-label-sm ${
                            cranialShape === shape
                              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          }`}
                        >
                          {shape}
                        </button>
                      )
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Occipucio
                  </span>
                  <div className="flex gap-1.5">
                    {(['Equilibrado', 'Prominente', 'Plano'] as OcciputType[]).map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setOcciput(occ)}
                        className={`px-2.5 py-1 rounded-full text-label-sm ${
                          occiput === occ
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                            : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Ángulo gonial
                  </span>
                  <input
                    type="number"
                    min="100"
                    max="145"
                    value={gonialAngleDeg}
                    onChange={(e) => setGonialAngleDeg(Number(e.target.value) || 124)}
                    className="w-20 px-2 py-1 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-mono-md text-center tabular-nums"
                  />
                </div>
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
                Capturar perfil lateral
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
