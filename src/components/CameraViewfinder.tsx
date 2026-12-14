import { ReactNode, useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from './ImageWithFallback';

interface CameraViewfinderProps {
  sampleImageUrl: string;
  alt: string;
  aspectClass?: 'aspect-[3/4]' | 'aspect-square';
  overlaySvg: ReactNode;
  topOverlay: ReactNode;
  bottomOverlay?: ReactNode;
  onCaptureDataUrl?: (dataUrl: string) => void;
  captureTriggerRef?: React.MutableRefObject<(() => string | null) | null>;
}

export function CameraViewfinder({
  sampleImageUrl,
  alt,
  aspectClass = 'aspect-[3/4]',
  overlaySvg,
  topOverlay,
  bottomOverlay,
  onCaptureDataUrl,
  captureTriggerRef,
}: CameraViewfinderProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [useLiveCamera, setUseLiveCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [currentSrc, setCurrentSrc] = useState(sampleImageUrl);

  useEffect(() => {
    setCurrentSrc(sampleImageUrl);
  }, [sampleImageUrl]);

  useEffect(() => {
    let active = true;

    async function startCamera() {
      setCameraError(null);
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Cámara no disponible en este navegador.');
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 960 } },
          audio: false,
        });
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch {
        if (active) {
          setCameraError('No se pudo activar la cámara; usando vista de referencia.');
          setUseLiveCamera(false);
        }
      }
    }

    if (useLiveCamera) {
      startCamera();
    } else if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    return () => {
      active = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [useLiveCamera]);

  useEffect(() => {
    if (!captureTriggerRef) return;
    captureTriggerRef.current = () => {
      if (useLiveCamera && videoRef.current && videoRef.current.videoWidth > 0) {
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(videoRef.current, 0, 0);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          setCurrentSrc(dataUrl);
          setUseLiveCamera(false);
          onCaptureDataUrl?.(dataUrl);
          return dataUrl;
        }
      }
      return currentSrc;
    };
  }, [captureTriggerRef, useLiveCamera, currentSrc, onCaptureDataUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUseLiveCamera(false);
        setCurrentSrc(reader.result);
        onCaptureDataUrl?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        className={`relative rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-highest dark:bg-dark-surface-container-highest ${aspectClass}`}
      >
        {useLiveCamera ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <ImageWithFallback
            src={currentSrc}
            alt={alt}
            className="w-full h-full object-cover"
          />
        )}

        {overlaySvg}
        {topOverlay}
        {bottomOverlay}
      </div>

      {/* Subtle utility controls for live camera or photo upload */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUseLiveCamera((v) => !v)}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              {useLiveCamera ? 'photo' : 'videocam'}
            </span>
            <span className="font-label text-label-sm whitespace-nowrap">
              {useLiveCamera ? 'Usar referencia' : 'Cámara en vivo'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              upload
            </span>
            <span className="font-label text-label-sm whitespace-nowrap">Subir foto</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {cameraError && (
          <span className="font-label text-label-sm text-accent truncate max-w-[190px]">
            {cameraError}
          </span>
        )}
      </div>
    </div>
  );
}
