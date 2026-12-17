import { useState } from 'react';
import { BackpackScreen } from './components/BackpackScreen';
import { CertificateScreen } from './components/CertificateScreen';
import { CreativeCornerModal } from './components/CreativeCornerModal';
import { MapScreen } from './components/MapScreen';
import { StagePlayScreen } from './components/StagePlayScreen';
import { TopBar } from './components/TopBar';
import { STAGES } from './data/gameData';
import { AvatarType, CustomBackgrounds, ScreenState, StageId } from './types/game';
import { playClick, stopSpeaking } from './utils/audio';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('WELCOME');
  const [playerName, setPlayerName] = useState<string>('Minh Anh');
  const [avatar, setAvatar] = useState<AvatarType>('girl');
  const [packedIds, setPackedIds] = useState<string[]>([]);

  const [greenIndex, setGreenIndex] = useState<number>(45);
  const [trashLevel, setTrashLevel] = useState<number>(55);
  const [trashCleaned, setTrashCleaned] = useState<number>(0);

  const [completedStages, setCompletedStages] = useState<StageId[]>([]);
  const [activeStageId, setActiveStageId] = useState<StageId>('halong');

  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isBilingual, setIsBilingual] = useState<boolean>(false);
  const [isCreativeOpen, setIsCreativeOpen] = useState<boolean>(false);
  const [customBackgrounds, setCustomBackgrounds] = useState<CustomBackgrounds>({});

  const clamp = (val: number, min = 0, max = 100) => Math.max(min, Math.min(max, val));

  const handlePackEcoItem = (itemId: string) => {
    setPackedIds((prev) => {
      if (prev.includes(itemId) || prev.length >= 3) return prev;
      return [...prev, itemId];
    });
    setGreenIndex((g) => clamp(g + 5));
    setTrashLevel((t) => clamp(t - 5));
  };

  const handleUpdateMeters = (deltaGreen: number, deltaTrash: number, deltaCleaned = 0) => {
    setGreenIndex((g) => clamp(g + deltaGreen));
    setTrashLevel((t) => clamp(t + deltaTrash));
    if (deltaCleaned > 0) {
      setTrashCleaned((c) => c + deltaCleaned);
    }
  };

  const handleCompleteStage = (stageId: StageId) => {
    setCompletedStages((prev) => (prev.includes(stageId) ? prev : [...prev, stageId]));
  };

  const handleRestart = () => {
    stopSpeaking();
    setScreen('WELCOME');
    setPackedIds([]);
    setGreenIndex(45);
    setTrashLevel(55);
    setTrashCleaned(0);
    setCompletedStages([]);
    setActiveStageId('halong');
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (!next) {
      stopSpeaking();
    } else {
      playClick(true);
    }
  };

  const handleToggleLanguage = () => {
    playClick(soundEnabled);
    setIsBilingual((prev) => !prev);
  };

  const allStagesDoneAfterCurrent = (currentId: StageId) => {
    const merged = completedStages.includes(currentId)
      ? completedStages
      : [...completedStages, currentId];
    return merged.length >= STAGES.length;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50/80 via-sky-50/60 to-teal-50/80">
      <TopBar
        screen={screen}
        soundEnabled={soundEnabled}
        isBilingual={isBilingual}
        onToggleSound={handleToggleSound}
        onToggleLanguage={handleToggleLanguage}
        onOpenCreativeCorner={() => setIsCreativeOpen(true)}
        onGoMap={() => {
          stopSpeaking();
          setScreen('MAP');
        }}
      />

      <main className="flex-1">
        {screen === 'WELCOME' && (
          <BackpackScreen
            playerName={playerName}
            avatar={avatar}
            packedIds={packedIds}
            greenIndex={greenIndex}
            isBilingual={isBilingual}
            soundEnabled={soundEnabled}
            onChangeName={setPlayerName}
            onChangeAvatar={setAvatar}
            onPackEcoItem={handlePackEcoItem}
            onStartJourney={() => setScreen('MAP')}
          />
        )}

        {screen === 'MAP' && (
          <MapScreen
            playerName={playerName}
            avatar={avatar}
            completedStages={completedStages}
            greenIndex={greenIndex}
            trashCleaned={trashCleaned}
            isBilingual={isBilingual}
            soundEnabled={soundEnabled}
            onSelectStage={(id) => {
              setActiveStageId(id);
              setScreen('STAGE');
            }}
            onGoCertificate={() => setScreen('CERTIFICATE')}
          />
        )}

        {screen === 'STAGE' && (
          <StagePlayScreen
            stageId={activeStageId}
            greenIndex={greenIndex}
            trashLevel={trashLevel}
            customBackgrounds={customBackgrounds}
            isBilingual={isBilingual}
            soundEnabled={soundEnabled}
            onUpdateMeters={handleUpdateMeters}
            onCompleteStage={handleCompleteStage}
            onGoMap={() => setScreen('MAP')}
            onGoNextStage={(nextId) => {
              setActiveStageId(nextId);
            }}
            onGoCertificate={() => setScreen('CERTIFICATE')}
            allStagesDoneAfterThis={allStagesDoneAfterCurrent(activeStageId)}
          />
        )}

        {screen === 'CERTIFICATE' && (
          <CertificateScreen
            playerName={playerName}
            avatar={avatar}
            greenIndex={greenIndex}
            trashCleaned={trashCleaned}
            completedStages={completedStages}
            isBilingual={isBilingual}
            soundEnabled={soundEnabled}
            onRestart={handleRestart}
          />
        )}
      </main>

      <CreativeCornerModal
        isOpen={isCreativeOpen}
        isBilingual={isBilingual}
        soundEnabled={soundEnabled}
        customBackgrounds={customBackgrounds}
        onUploadBackground={(stageId, dataUrl) =>
          setCustomBackgrounds((prev) => ({ ...prev, [stageId]: dataUrl }))
        }
        onRemoveBackground={(stageId) =>
          setCustomBackgrounds((prev) => {
            const copy = { ...prev };
            delete copy[stageId];
            return copy;
          })
        }
        onClose={() => setIsCreativeOpen(false)}
      />
    </div>
  );
}
