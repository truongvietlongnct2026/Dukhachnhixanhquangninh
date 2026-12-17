export type ScreenState = 'WELCOME' | 'MAP' | 'STAGE' | 'CERTIFICATE';

export type AvatarType = 'boy' | 'girl';

export type StageId = 'halong' | 'coto' | 'binhlieu' | 'yentu';

export interface BackpackItem {
  id: string;
  nameVi: string;
  nameEn: string;
  isEco: boolean;
  tipVi: string;
  tipEn: string;
}

export interface ScenarioChoice {
  id: string;
  labelVi: string;
  labelEn: string;
  isGreen: boolean;
  feedbackVi: string;
  feedbackEn: string;
}

export interface Scenario {
  id: string;
  promptVi: string;
  promptEn: string;
  mascot: 'turtle' | 'starfish';
  choices: [ScenarioChoice, ScenarioChoice];
}

export interface StageInfo {
  id: StageId;
  order: number;
  titleVi: string;
  titleEn: string;
  badgeTitleVi: string;
  badgeTitleEn: string;
  shortDescVi: string;
  shortDescEn: string;
  mascot: 'turtle' | 'starfish';
  scenarios: [Scenario, Scenario];
  miniGameTitleVi: string;
  miniGameTitleEn: string;
  miniGameInstructionVi: string;
  miniGameInstructionEn: string;
  miniGameDurationSec: number;
}

export interface HandbookTip {
  id: number;
  titleVi: string;
  titleEn: string;
  messageVi: string;
  messageEn: string;
  placeVi: string;
}

export type CustomBackgrounds = Partial<Record<StageId, string>>;
