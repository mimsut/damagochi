import { create } from 'zustand';

export type BackgroundKey = 'park' | 'palace' | 'garden' | 'ocean' | 'mountain' | 'flower';

export interface GameState {
  // 기본 상태
  hunger: number;      // 배고픔 0~100
  health: number;      // 건강 0~100
  happiness: number;   // 행복도 0~100
  intimacy: number;    // 친밀도 0~100

  // 성장
  level: number;
  exp: number;
  expToNext: number;
  evolutionStage: number; // 0: 알, 1: 아기, 2: 꼬마, 3: 성인, 4: 슈퍼

  // 상태
  isSleeping: boolean;
  mood: 'happy' | 'normal' | 'sad' | 'angry';
  lastUpdated: number;

  // 미니게임
  miniGamePlaysToday: number;
  lastMiniGameDate: string;

  // 커스텀
  duckName: string;
  background: BackgroundKey;

  // 액션
  feed: () => void;
  play: () => void;
  sleep: () => void;
  wakeUp: () => void;
  addExp: (amount: number) => void;
  tickDecay: () => void;
  breathingComplete: () => void;
  stretchingComplete: () => void;
  miniGameComplete: (score: number) => void;
  canPlayMiniGame: () => boolean;
  updateMood: () => void;
  loadFromStorage: () => void;
  saveToStorage: () => void;
  setDuckName: (name: string) => void;
  setBackground: (bg: BackgroundKey) => void;
}

const EVOLUTION_LEVELS = [0, 1, 5, 15, 30];
const EXP_PER_LEVEL = [0, 10, 20, 40, 80, 120, 160, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400, 2600, 2800, 3000, 3500];

function getEvolutionStage(level: number): number {
  for (let i = EVOLUTION_LEVELS.length - 1; i >= 0; i--) {
    if (level >= EVOLUTION_LEVELS[i]) return i;
  }
  return 0;
}

function getExpToNext(level: number): number {
  if (level < EXP_PER_LEVEL.length) return EXP_PER_LEVEL[level];
  return 3500 + (level - 29) * 500;
}

function getMood(hunger: number, happiness: number, health: number): GameState['mood'] {
  const avg = (hunger + happiness + health) / 3;
  if (avg >= 70) return 'happy';
  if (avg >= 40) return 'normal';
  if (hunger < 20) return 'angry';
  return 'sad';
}

const STORAGE_KEY = 'damaquack-save';

function loadState(): Partial<GameState> | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* ignore */ }
  return null;
}

function saveState(state: GameState) {
  const data = {
    hunger: state.hunger,
    health: state.health,
    happiness: state.happiness,
    intimacy: state.intimacy,
    level: state.level,
    exp: state.exp,
    expToNext: state.expToNext,
    evolutionStage: state.evolutionStage,
    isSleeping: state.isSleeping,
    mood: state.mood,
    lastUpdated: Date.now(),
    miniGamePlaysToday: state.miniGamePlaysToday,
    lastMiniGameDate: state.lastMiniGameDate,
    duckName: state.duckName,
    background: state.background,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const initialState = {
  hunger: 70,
  health: 80,
  happiness: 70,
  intimacy: 0,
  level: 1,
  exp: 0,
  expToNext: 10,
  evolutionStage: 1,
  isSleeping: false,
  mood: 'happy' as const,
  lastUpdated: Date.now(),
  miniGamePlaysToday: 0,
  lastMiniGameDate: '',
  duckName: '오꿈이',
  background: 'park' as BackgroundKey,
};

export const useGameStore = create<GameState>((set, get) => ({
  ...initialState,

  feed: () => {
    const state = get();
    if (state.isSleeping) return;
    set({
      hunger: Math.min(100, state.hunger + 25),
      intimacy: Math.min(100, state.intimacy + 1),
    });
    get().addExp(5);
    get().updateMood();
    get().saveToStorage();
  },

  play: () => {
    const state = get();
    if (state.isSleeping) return;
    set({
      happiness: Math.min(100, state.happiness + 20),
      hunger: Math.max(0, state.hunger - 5),
      health: Math.max(0, state.health - 3),
      intimacy: Math.min(100, state.intimacy + 2),
    });
    get().addExp(8);
    get().updateMood();
    get().saveToStorage();
  },

  sleep: () => {
    set({ isSleeping: true });
    get().saveToStorage();
  },

  wakeUp: () => {
    const state = get();
    set({
      isSleeping: false,
      health: Math.min(100, state.health + 30),
      happiness: Math.min(100, state.happiness + 10),
    });
    get().addExp(3);
    get().updateMood();
    get().saveToStorage();
  },

  addExp: (amount: number) => {
    const state = get();
    let newExp = state.exp + amount;
    let newLevel = state.level;
    let newExpToNext = state.expToNext;

    while (newExp >= newExpToNext) {
      newExp -= newExpToNext;
      newLevel++;
      newExpToNext = getExpToNext(newLevel);
    }

    set({
      exp: newExp,
      level: newLevel,
      expToNext: newExpToNext,
      evolutionStage: getEvolutionStage(newLevel),
    });
  },

  tickDecay: () => {
    const state = get();
    if (state.isSleeping) {
      set({
        health: Math.min(100, state.health + 2),
      });
    } else {
      set({
        hunger: Math.max(0, state.hunger - 2),
        happiness: Math.max(0, state.happiness - 1),
        health: Math.max(0, state.health - 0.5),
      });
    }
    get().updateMood();
    get().saveToStorage();
  },

  breathingComplete: () => {
    const state = get();
    set({
      happiness: Math.min(100, state.happiness + 15),
      health: Math.min(100, state.health + 10),
      intimacy: Math.min(100, state.intimacy + 3),
    });
    get().addExp(10);
    get().updateMood();
    get().saveToStorage();
  },

  stretchingComplete: () => {
    const state = get();
    set({
      health: Math.min(100, state.health + 20),
      happiness: Math.min(100, state.happiness + 10),
      intimacy: Math.min(100, state.intimacy + 3),
    });
    get().addExp(10);
    get().updateMood();
    get().saveToStorage();
  },

  miniGameComplete: (score: number) => {
    const state = get();
    const today = new Date().toDateString();
    set({
      happiness: Math.min(100, state.happiness + 15),
      intimacy: Math.min(100, state.intimacy + 2),
      miniGamePlaysToday: (state.lastMiniGameDate === today ? state.miniGamePlaysToday : 0) + 1,
      lastMiniGameDate: today,
    });
    get().addExp(Math.floor(score / 2));
    get().updateMood();
    get().saveToStorage();
  },

  canPlayMiniGame: () => {
    const state = get();
    const today = new Date().toDateString();
    if (state.lastMiniGameDate !== today) return true;
    return state.miniGamePlaysToday < 3;
  },

  updateMood: () => {
    const state = get();
    set({ mood: getMood(state.hunger, state.happiness, state.health) });
  },

  loadFromStorage: () => {
    const saved = loadState();
    if (saved) {
      set({ ...saved });
      const now = Date.now();
      const elapsed = now - (saved.lastUpdated || now);
      const ticks = Math.floor(elapsed / 30000);
      if (ticks > 0) {
        const state = get();
        const decay = Math.min(ticks, 100);
        set({
          hunger: Math.max(0, state.hunger - decay * 2),
          happiness: Math.max(0, state.happiness - decay),
          lastUpdated: now,
        });
        get().updateMood();
      }
    }
  },

  saveToStorage: () => {
    saveState(get());
  },

  setDuckName: (name: string) => {
    set({ duckName: name || '오꿈이' });
    get().saveToStorage();
  },

  setBackground: (bg: BackgroundKey) => {
    set({ background: bg });
    get().saveToStorage();
  },
}));
