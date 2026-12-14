export type ScreenId =
  | 'inicio'
  | 'scan-frontal'
  | 'scan-lateral'
  | 'scan-cabello'
  | 'diagnostico'
  | 'simulador';

export type FaceShape = 'Diamante' | 'Cuadrado' | 'Ovalado' | 'Redondo' | 'Alargado';
export type CranialShape = 'Mesocéfalo' | 'Braquicéfalo' | 'Dolicocéfalo';
export type OcciputType = 'Equilibrado' | 'Prominente' | 'Plano';
export type HairTexture = 'Liso' | 'Ondulado' | 'Rizado';
export type HairDensity = 'Baja' | 'Media' | 'Alta';
export type ClientStatus = 'pending' | 'diagnosed' | 'simulated';

export interface FrontalScanData {
  captured: boolean;
  imageUrl: string;
  foreheadCm: number;
  cheekboneCm: number;
  jawCm: number;
  tiltDeg: number;
  faceShape: FaceShape;
  ratio: string;
}

export interface LateralScanData {
  captured: boolean;
  imageUrl: string;
  cranialLengthCm: number;
  cranialShape: CranialShape;
  occiput: OcciputType;
  gonialAngleDeg: number;
}

export interface HairScanData {
  captured: boolean;
  imageUrl: string;
  texture: HairTexture;
  density: HairDensity;
  whorlDetected: boolean;
}

export interface ClientProfile {
  id: string;
  name: string;
  status: ClientStatus;
  topMatchPercent?: number;
  savedCutId?: string;
  frontal: FrontalScanData;
  lateral: LateralScanData;
  hair: HairScanData;
  updatedAt: string;
}

export interface HaircutOption {
  id: 'crop' | 'quiff' | 'french' | 'sidepart';
  shortLabel: string;
  title: string;
  imageUrl: string;
  footerTag: string;
  recipe: string;
  profileLineNote: string;
  baseDescription: string;
  idealFaces: FaceShape[];
  idealTextures: HairTexture[];
  idealDensities: HairDensity[];
  defaultMatch: number;
}

export interface RankedHaircut extends HaircutOption {
  matchPercent: number;
  personalizedReason: string;
}

export interface BarberSettings {
  barberName: string;
  chairNumber: string;
  theme: 'light' | 'dark';
}
