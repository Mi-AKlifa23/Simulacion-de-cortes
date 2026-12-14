import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { DesktopStudioBar } from './components/DesktopStudioBar';
import { NewClientModal } from './components/NewClientModal';
import { ScreenDiagnostico } from './components/ScreenDiagnostico';
import { ScreenInicio } from './components/ScreenInicio';
import { ScreenScanCabello } from './components/ScreenScanCabello';
import { ScreenScanFrontal } from './components/ScreenScanFrontal';
import { ScreenScanLateral } from './components/ScreenScanLateral';
import { ScreenSimulador } from './components/ScreenSimulador';
import { SettingsModal } from './components/SettingsModal';
import {
  DEFAULT_SETTINGS,
  INITIAL_CLIENTS,
  STITCH_IMAGES,
  rankHaircutsForClient,
} from './data/visagismData';
import {
  BarberSettings,
  ClientProfile,
  FrontalScanData,
  HairScanData,
  HaircutOption,
  LateralScanData,
  ScreenId,
} from './types';

const STORAGE_CLIENTS_KEY = 'navaja_trazo_clients_v1';
const STORAGE_SETTINGS_KEY = 'navaja_trazo_settings_v1';

function loadClients(): ClientProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_CLIENTS_KEY);
    if (!raw) return INITIAL_CLIENTS;
    const parsed = JSON.parse(raw) as ClientProfile[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_CLIENTS;
  } catch {
    return INITIAL_CLIENTS;
  }
}

function loadSettings(): BarberSettings {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<BarberSettings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [clients, setClients] = useState<ClientProfile[]>(loadClients);
  const [settings, setSettings] = useState<BarberSettings>(loadSettings);
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('inicio');
  const [activeClientId, setActiveClientId] = useState<string>(
    INITIAL_CLIENTS[0].id
  );
  const [selectedCutId, setSelectedCutId] =
    useState<HaircutOption['id']>('crop');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [newClientModalOpen, setNewClientModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CLIENTS_KEY, JSON.stringify(clients));
    } catch {
      // Ignore quota errors on large local data URLs
    }
  }, [clients]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const activeClient =
    clients.find((c) => c.id === activeClientId) ?? clients[0];

  const updateActiveClient = (
    updater: (client: ClientProfile) => ClientProfile
  ) => {
    setClients((prev) =>
      prev.map((c) => (c.id === activeClient.id ? updater(c) : c))
    );
  };

  const handleSelectClientFromInicio = (client: ClientProfile) => {
    setActiveClientId(client.id);
    if (client.status === 'pending') {
      setCurrentScreen('scan-frontal');
    } else {
      const topCut =
        (client.savedCutId as HaircutOption['id'] | undefined) ??
        rankHaircutsForClient(client)[0].id;
      setSelectedCutId(topCut);
      setCurrentScreen('diagnostico');
    }
  };

  const handleCreateAndScan = (name: string) => {
    const newClient: ClientProfile = {
      id: `client-${Date.now()}`,
      name,
      status: 'pending',
      frontal: {
        captured: false,
        imageUrl: STITCH_IMAGES.mateoFrontal,
        foreheadCm: 12.4,
        cheekboneCm: 14.2,
        jawCm: 11.1,
        tiltDeg: 0,
        faceShape: 'Diamante',
        ratio: '1.32 ratio',
      },
      lateral: {
        captured: false,
        imageUrl: STITCH_IMAGES.mateoLateral,
        cranialLengthCm: 19.1,
        cranialShape: 'Mesocéfalo',
        occiput: 'Equilibrado',
        gonialAngleDeg: 124,
      },
      hair: {
        captured: false,
        imageUrl: STITCH_IMAGES.mateoCabello,
        texture: 'Ondulado',
        density: 'Media',
        whorlDetected: true,
      },
      updatedAt: 'Ahora',
    };
    setClients((prev) => [newClient, ...prev]);
    setActiveClientId(newClient.id);
    setNewClientModalOpen(false);
    setCurrentScreen('scan-frontal');
  };

  const handleSelectExistingForScan = (clientId: string) => {
    setActiveClientId(clientId);
    setNewClientModalOpen(false);
    setCurrentScreen('scan-frontal');
  };

  const handleFrontalComplete = (frontal: FrontalScanData) => {
    updateActiveClient((c) => ({ ...c, frontal, updatedAt: 'Ahora' }));
    setCurrentScreen('scan-lateral');
  };

  const handleLateralComplete = (lateral: LateralScanData) => {
    updateActiveClient((c) => ({ ...c, lateral, updatedAt: 'Ahora' }));
    setCurrentScreen('scan-cabello');
  };

  const handleHairComplete = (hair: HairScanData) => {
    const updatedCandidate: ClientProfile = {
      ...activeClient,
      hair,
      status: 'diagnosed',
      updatedAt: 'Ahora',
    };
    const ranked = rankHaircutsForClient(updatedCandidate);
    const topMatch = ranked[0]?.matchPercent ?? 96;

    updateActiveClient((c) => ({
      ...c,
      hair,
      status: 'diagnosed',
      topMatchPercent: topMatch,
      updatedAt: 'Ahora',
    }));
    setSelectedCutId(ranked[0]?.id ?? 'crop');
    setCurrentScreen('diagnostico');
  };

  const handleSaveCut = (cutId: HaircutOption['id']) => {
    updateActiveClient((c) => ({
      ...c,
      status: 'simulated',
      savedCutId: cutId,
      updatedAt: 'Ahora',
    }));
    setToastMessage(`Corte guardado en la ficha de ${activeClient.name}`);
    setCurrentScreen('inicio');
  };

  const handleResetDemo = () => {
    setClients(INITIAL_CLIENTS);
    setActiveClientId(INITIAL_CLIENTS[0].id);
    setSettings(DEFAULT_SETTINGS);
    setCurrentScreen('inicio');
    setToastMessage('Consultas de ejemplo restauradas');
  };

  const showBottomNav =
    currentScreen === 'inicio' || currentScreen === 'diagnostico';

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <DesktopStudioBar
        currentScreen={currentScreen}
        settings={settings}
        onNavigate={(screen) => {
          if (screen === 'diagnostico' && activeClient.status === 'pending') {
            const firstDiagnosed =
              clients.find((c) => c.status !== 'pending') ?? clients[0];
            setActiveClientId(firstDiagnosed.id);
          }
          setCurrentScreen(screen);
        }}
        onOpenNewScan={() => setNewClientModalOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {currentScreen === 'inicio' && (
        <ScreenInicio
          settings={settings}
          clients={clients}
          onStartNewScan={() => setNewClientModalOpen(true)}
          onSelectClient={handleSelectClientFromInicio}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      {currentScreen === 'scan-frontal' && (
        <ScreenScanFrontal
          client={activeClient}
          onBack={() => setCurrentScreen('inicio')}
          onComplete={handleFrontalComplete}
        />
      )}

      {currentScreen === 'scan-lateral' && (
        <ScreenScanLateral
          client={activeClient}
          onBack={() => setCurrentScreen('scan-frontal')}
          onComplete={handleLateralComplete}
        />
      )}

      {currentScreen === 'scan-cabello' && (
        <ScreenScanCabello
          client={activeClient}
          onBack={() => setCurrentScreen('scan-lateral')}
          onComplete={handleHairComplete}
        />
      )}

      {currentScreen === 'diagnostico' && (
        <ScreenDiagnostico
          client={activeClient}
          onRescan={() => setCurrentScreen('scan-frontal')}
          onSelectCut={(cutId) => {
            setSelectedCutId(cutId);
            setCurrentScreen('simulador');
          }}
        />
      )}

      {currentScreen === 'simulador' && (
        <ScreenSimulador
          client={activeClient}
          initialCutId={selectedCutId}
          onBack={() => setCurrentScreen('diagnostico')}
          onSaveCut={handleSaveCut}
        />
      )}

      {showBottomNav && (
        <BottomNav
          currentScreen={currentScreen}
          onNavigate={(screen) => {
            if (screen === 'diagnostico' && activeClient.status === 'pending') {
              const firstDiagnosed =
                clients.find((c) => c.status !== 'pending') ?? clients[0];
              setActiveClientId(firstDiagnosed.id);
            }
            setCurrentScreen(screen);
          }}
        />
      )}

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onSave={setSettings}
        onResetDemo={handleResetDemo}
      />

      <NewClientModal
        open={newClientModalOpen}
        pendingClients={clients.filter((c) => c.status === 'pending')}
        onClose={() => setNewClientModalOpen(false)}
        onCreateAndScan={handleCreateAndScan}
        onSelectExisting={handleSelectExistingForScan}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface shadow-lg flex items-center gap-2 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-base text-success" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-md">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
