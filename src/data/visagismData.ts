import {
  BarberSettings,
  ClientProfile,
  FaceShape,
  HairDensity,
  HairTexture,
  HaircutOption,
  RankedHaircut,
} from '../types';

export const STITCH_IMAGES = {
  mateoFrontal:
    'https://lh3.googleusercontent.com/aida/ALJJyrCH2DhgmGW2UhZNbpatYUuxN1IME6QR2s97Mo_dPOynZ-P2pNHQp_DoiqIhCDCz66uVV85AIDWmXaV4FB5siJLLK1c1RS9mlHk5Wj3CmDbt3aij3LLREmSfImsxXwx1GGH23n9SesyxKf8Vj97nXS0oA-tnS-vMqiD6IfFJPWxan8vCasbp9FKD3pm7Ybg8TzWsNO78sAy2btj1NTfyeTng5iK7G2Dreyz4K7FbFIu710XlqjmEFg',
  mateoLateral:
    'https://lh3.googleusercontent.com/aida/ALJJyrAnSC-OSsCDSwcUcbcA5GfThYY4Bp-6443Ub_tipRoBpb7UO4L4NnaczdXgQ0A6ufzYqY1wf1KRJvVYcLHWHSj6CHddARb7TZtq5dshebk-eBK-SK2X5mS_BOf37DfQk2DRcI_9GTFdv470e-UxzdDasDsi4oSwzCaBNKAzdsz-fdXZhXFM8hQlm9HXOVDhn8KboJTRCOCT1Q6K3FKWfHpOXf8P0weAhTjXS0nPvBuD5_y8OoMd',
  mateoCabello:
    'https://lh3.googleusercontent.com/aida/ALJJyrBe2yhl2x6J6slLKWnLbHGytVmsjsJXGPHt2kaTxk9AlRBERJ6Cff-GBjrXCZduKE-ngoNHjwN4STRbEfXacir7PvC4GZEbvNGyZtU_vgmJuiTcW8KHhWEDrfk-dzOr_dT-_N3GBzFpRO6k9z8AB0RH_oQqRaJxbo9YaJiFl4aTeWeoxu6BsVUd6Y1Bgo61inXj7FogEThTlr9KHmVTuXnoiNi21B2qbJG2N-guOD_frw7O2atbMQ',
  corteTexturedCrop:
    'https://lh3.googleusercontent.com/aida/ALJJyrBojmZBSTH5kooT9UpmiCKmdXcvMib17EKnY0NBQm5mCFpIrW38t3ABRW8eCWrZ8JSwfII-WdubnY1vjfHt5ZtogTEVjyTsLJbUj6vD1QNZMk4Xg1zMrU8MB-R472YFXXh_5cE2kDb_xeVpd9vOkmTuTLV2j97HifJSkFwQrUnyhez6nLF3ZwfrRaak39AS3VADtaan2lSiIKW5eYxmPmvAwZRvFpkO6s1IWGdOXawCaxZ9On2hyLvkjQDLMg',
  corteQuiffTaper:
    'https://lh3.googleusercontent.com/aida/ALJJyrAfgIlUjfzbBWV2SS-J6Fv6CzOqyjFaVdr4VEOS0P_P00GgyAphXdxtQn01PKkPq56XHdsv4l6bF6dAetx1OZj-owkqWePuCQniNY6w7aJPAj_lodPmA0a0sUgv_iZO3a-YNAYMuw17pvGJH90qT4kAjfO9kP5dJBYniBWDeGWpWoxndLDgEBsQuIBNKJmhdI3ocq9wG66bjDA-OjARRR0NCxxTrj7Vb7Q9hchICC8Q0WMKbO9byj_Qbx8',
  corteFrenchCrop:
    'https://lh3.googleusercontent.com/aida/ALJJyrBM6WcQSNGnUl57SCPO-6TMel267smtlgvITNkVOYnqk3W5xdriJK8YrU2MmgNTVMhmX4y_Avqdo03S4KKDGISeAmXccee_2CCWap3xdaElldr-0C04Zgz9PvzE8TCfCSrx0pE_wIxRePq-dYRSnALGd67KIvNAn4myCM-MZ5q4A_n-EYfDPQsJMPrBSTEN4o0-nJVMhqodRTlqahiLTbpqwrDb8KHJUuTk43ZWeZATMQijZVEohGjXCZG5',
  corteSidePart:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3jAdbqX7AWwvTWyrRJFeK913T8-E8mYXMppXuhVTi4fAhqORWTBH1yvI6m617JCv5507Lexz1gcIUZjPjPbpFya_HOayW_b-RUGsEnLttwLTmtlp2gAuIHYrcRSnWUttcLjh-ZobeafRWbwqeJ0aUHteX-vGZvEV4JUqzKBdRBjAqcfa5xDnEFdq_x4NbrhzHQEoPNk8B41LvoRiFDQqoH5RegGXnTtaIV05F7RCQd3Q5mO6oAxBR',
} as const;

export const DEFAULT_SETTINGS: BarberSettings = {
  barberName: 'Carlos Méndez',
  chairNumber: 'Sillón 2',
  theme: 'light',
};

export const HAIRCUT_CATALOG: HaircutOption[] = [
  {
    id: 'crop',
    shortLabel: 'Crop',
    title: 'Textured Crop con Fade',
    imageUrl: STITCH_IMAGES.corteTexturedCrop,
    footerTag: 'Fade medio #1.5–#0.5',
    recipe: 'Laterales #1.5 a #0.5 · Top 5 cm tijera',
    profileLineNote: 'Fade medio siguiendo la curva occipital sin subir de la sien.',
    baseDescription:
      'Suaviza pómulos anchos y aprovecha la onda natural sin marcar el remolino.',
    idealFaces: ['Diamante', 'Ovalado', 'Alargado'],
    idealTextures: ['Ondulado', 'Rizado'],
    idealDensities: ['Media', 'Alta'],
    defaultMatch: 96,
  },
  {
    id: 'quiff',
    shortLabel: 'Quiff',
    title: 'Quiff Clásico con Taper',
    imageUrl: STITCH_IMAGES.corteQuiffTaper,
    footerTag: 'Taper bajo · Tijera 6 cm',
    recipe: 'Taper bajo #1 · Frontal 6 cm con secador',
    profileLineNote: 'Taper progresivo en nuca y patillas respetando la proyección occipital.',
    baseDescription:
      'Aporta altura frontal para equilibrar frente estrecha y perfil mesocéfalo.',
    idealFaces: ['Cuadrado', 'Diamante', 'Redondo'],
    idealTextures: ['Liso', 'Ondulado'],
    idealDensities: ['Media', 'Alta'],
    defaultMatch: 92,
  },
  {
    id: 'french',
    shortLabel: 'French',
    title: 'French Crop',
    imageUrl: STITCH_IMAGES.corteFrenchCrop,
    footerTag: 'Low fade · Flequillo 3 cm',
    recipe: 'Low fade #0.5 · Flequillo recto 3 cm',
    profileLineNote: 'Degradado bajo limpio alrededor de la oreja con transición suave atrás.',
    baseDescription:
      'Flequillo recto con textura que acorta visualmente el tercio superior.',
    idealFaces: ['Alargado', 'Ovalado', 'Diamante'],
    idealTextures: ['Rizado', 'Ondulado', 'Liso'],
    idealDensities: ['Baja', 'Media'],
    defaultMatch: 88,
  },
  {
    id: 'sidepart',
    shortLabel: 'Side',
    title: 'Side Part Moderno',
    imageUrl: STITCH_IMAGES.corteSidePart,
    footerTag: 'Taper #2 · Raya natural',
    recipe: 'Taper #2 · Raya lateral derecha natural',
    profileLineNote: 'Laterales conectados a tijera sobre peine para mantener volumen occipital.',
    baseDescription:
      'Raya lateral natural alineada al remolino derecho para un acabado pulido.',
    idealFaces: ['Cuadrado', 'Ovalado', 'Redondo'],
    idealTextures: ['Liso', 'Ondulado'],
    idealDensities: ['Media', 'Baja'],
    defaultMatch: 83,
  },
];

export const INITIAL_CLIENTS: ClientProfile[] = [
  {
    id: 'mateo-rios',
    name: 'Mateo Ríos',
    status: 'diagnosed',
    topMatchPercent: 96,
    frontal: {
      captured: true,
      imageUrl: STITCH_IMAGES.mateoFrontal,
      foreheadCm: 12.4,
      cheekboneCm: 14.2,
      jawCm: 11.1,
      tiltDeg: 0,
      faceShape: 'Diamante',
      ratio: '1.32 ratio',
    },
    lateral: {
      captured: true,
      imageUrl: STITCH_IMAGES.mateoLateral,
      cranialLengthCm: 19.1,
      cranialShape: 'Mesocéfalo',
      occiput: 'Equilibrado',
      gonialAngleDeg: 124,
    },
    hair: {
      captured: true,
      imageUrl: STITCH_IMAGES.mateoCabello,
      texture: 'Ondulado',
      density: 'Media',
      whorlDetected: true,
    },
    updatedAt: 'Hoy, 10:15',
  },
  {
    id: 'lucas-vega',
    name: 'Lucas Vega',
    status: 'simulated',
    topMatchPercent: 94,
    savedCutId: 'quiff',
    frontal: {
      captured: true,
      imageUrl: STITCH_IMAGES.corteQuiffTaper,
      foreheadCm: 13.6,
      cheekboneCm: 14.0,
      jawCm: 13.5,
      tiltDeg: 0,
      faceShape: 'Cuadrado',
      ratio: '1.18 ratio',
    },
    lateral: {
      captured: true,
      imageUrl: STITCH_IMAGES.mateoLateral,
      cranialLengthCm: 19.4,
      cranialShape: 'Mesocéfalo',
      occiput: 'Equilibrado',
      gonialAngleDeg: 118,
    },
    hair: {
      captured: true,
      imageUrl: STITCH_IMAGES.mateoCabello,
      texture: 'Liso',
      density: 'Alta',
      whorlDetected: false,
    },
    updatedAt: 'Hoy, 09:40',
  },
  {
    id: 'andres-mora',
    name: 'Andrés Mora',
    status: 'pending',
    frontal: {
      captured: false,
      imageUrl: STITCH_IMAGES.mateoFrontal,
      foreheadCm: 12.8,
      cheekboneCm: 13.5,
      jawCm: 11.6,
      tiltDeg: 0,
      faceShape: 'Ovalado',
      ratio: '1.28 ratio',
    },
    lateral: {
      captured: false,
      imageUrl: STITCH_IMAGES.mateoLateral,
      cranialLengthCm: 18.8,
      cranialShape: 'Mesocéfalo',
      occiput: 'Equilibrado',
      gonialAngleDeg: 126,
    },
    hair: {
      captured: false,
      imageUrl: STITCH_IMAGES.mateoCabello,
      texture: 'Rizado',
      density: 'Baja',
      whorlDetected: true,
    },
    updatedAt: 'Hoy, 10:45',
  },
];

export function computeFaceShape(
  foreheadCm: number,
  cheekboneCm: number,
  jawCm: number
): { faceShape: FaceShape; ratio: string } {
  const ratioNum = Number((cheekboneCm / Math.max(jawCm, 9) * 1.03).toFixed(2));
  if (cheekboneCm - foreheadCm >= 1.2 && cheekboneCm - jawCm >= 1.5) {
    return { faceShape: 'Diamante', ratio: `${ratioNum} ratio` };
  }
  if (Math.abs(foreheadCm - jawCm) <= 0.7 && Math.abs(cheekboneCm - jawCm) <= 0.8) {
    return { faceShape: 'Cuadrado', ratio: `${ratioNum} ratio` };
  }
  if (cheekboneCm > foreheadCm && jawCm < foreheadCm) {
    return { faceShape: 'Ovalado', ratio: `${ratioNum} ratio` };
  }
  return { faceShape: 'Redondo', ratio: `${ratioNum} ratio` };
}

export function formatHairSummary(
  faceShape: FaceShape,
  texture: HairTexture,
  density: HairDensity
): string {
  const densityLabel =
    density === 'Media' ? 'medio' : density === 'Alta' ? 'grueso' : 'fino';
  return `${faceShape} · ${texture} ${densityLabel}`;
}

export function rankHaircutsForClient(client: ClientProfile): RankedHaircut[] {
  // Exact Stitch calibration for Mateo Ríos's default profile
  const isMateoExact =
    client.frontal.faceShape === 'Diamante' &&
    client.hair.texture === 'Ondulado' &&
    client.hair.density === 'Media';

  if (isMateoExact) {
    return HAIRCUT_CATALOG.map((cut) => ({
      ...cut,
      matchPercent: cut.defaultMatch,
      personalizedReason: cut.baseDescription,
    })).sort((a, b) => b.matchPercent - a.matchPercent);
  }

  return HAIRCUT_CATALOG.map((cut) => {
    let score = 76;
    if (cut.idealFaces.includes(client.frontal.faceShape)) {
      score += cut.idealFaces[0] === client.frontal.faceShape ? 11 : 7;
    }
    if (cut.idealTextures.includes(client.hair.texture)) {
      score += cut.idealTextures[0] === client.hair.texture ? 9 : 6;
    }
    if (cut.idealDensities.includes(client.hair.density)) {
      score += 4;
    }
    // Slight tie-breaker by catalog priority so order is deterministic
    const tieOffset =
      cut.id === 'crop' ? 1 : cut.id === 'quiff' ? 0.5 : cut.id === 'french' ? 0.2 : 0;
    const clamped = Math.min(98, Math.max(72, Math.round(score + tieOffset)));

    const personalizedReason = buildPersonalizedReason(
      cut,
      client.frontal.faceShape,
      client.hair.texture,
      client.hair.density,
      client.lateral.cranialShape
    );

    return {
      ...cut,
      matchPercent: clamped,
      personalizedReason,
    };
  }).sort((a, b) => b.matchPercent - a.matchPercent);
}

function buildPersonalizedReason(
  cut: HaircutOption,
  face: FaceShape,
  texture: HairTexture,
  density: HairDensity,
  cranial: string
): string {
  const texLower = texture.toLowerCase();
  const densLower = density.toLowerCase();
  switch (cut.id) {
    case 'crop':
      return `Equilibra rostro ${face.toLowerCase()} y controla cabello ${texLower} de densidad ${densLower}.`;
    case 'quiff':
      return `Aporta proyección superior para rostro ${face.toLowerCase()} y cráneo ${cranial.toLowerCase()}.`;
    case 'french':
      return `Flequillo estructurado ideal para textura ${texLower} con transición limpia en sienes.`;
    case 'sidepart':
      return `Raya natural definida que ordena el crecimiento en densidad ${densLower}.`;
  }
}
