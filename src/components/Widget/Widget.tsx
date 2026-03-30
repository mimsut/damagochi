import { useState, useEffect, useCallback, useRef } from 'react';
import { useGameStore } from '../../store/useGameStore';
import type { BackgroundKey } from '../../store/useGameStore';
import DuckCharacter from '../DuckCharacter/DuckCharacter';
import StatusBars from '../StatusBars/StatusBars';
import MessageBubble from '../MessageBubble/MessageBubble';
import Breathing from '../Breathing/Breathing';
import Stretching from '../Stretching/Stretching';
import MiniGame from '../MiniGame/MiniGame';
import Donation from '../Donation/Donation';
import Cheer from '../Cheer/Cheer';
import MoodCheck from '../MoodCheck/MoodCheck';
import Comfort from '../Comfort/Comfort';
import Talk from '../Talk/Talk';
import Gratitude from '../Gratitude/Gratitude';
import styles from './Widget.module.css';

type Screen = 'main' | 'breathing' | 'stretching' | 'minigame' | 'donation'
            | 'cheer' | 'moodcheck' | 'comfort' | 'talk' | 'gratitude';

function LevelIndicator({ level, clampedLevel }: { level: number; clampedLevel: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span style={{ fontSize: 11, color: '#fbbf24' }}>★ Lv.{level}</span>;
  }
  return (
    <img
      src={`/levels/lv.${clampedLevel}.svg`}
      style={{ height: 28, width: 'auto' }}
      alt={`Lv.${level}`}
      onError={() => setFailed(true)}
    />
  );
}

const BACKGROUNDS: BackgroundKey[] = ['park', 'palace', 'garden', 'ocean', 'mountain', 'flower'];

const BG_ICONS: Record<BackgroundKey, string> = {
  park: '🌳',
  palace: '🕌',
  garden: '⛲',
  ocean: '🌊',
  mountain: '⛰️',
  flower: '🌸',
};

// CSS gradient fallbacks — always visible even without PNG files
const BG_GRADIENTS: Record<BackgroundKey, string> = {
  park:     'linear-gradient(180deg, #4ade80 0%, #166534 100%)',
  palace:   'linear-gradient(180deg, #1e3a8a 0%, #d4af37 100%)',
  garden:   'linear-gradient(180deg, #f9a8d4 0%, #4ade80 100%)',
  ocean:    'linear-gradient(180deg, #0ea5e9 0%, #0c4a6e 100%)',
  mountain: 'linear-gradient(180deg, #94a3b8 0%, #78350f 100%)',
  flower:   'linear-gradient(180deg, #f9a8d4 0%, #fde68a 100%)',
};

const SUB_BTNS: Array<{
  screen: Screen;
  icon: string;
  label: string;
  disabled?: (sleeping: boolean, canGame: boolean) => boolean;
}> = [
  { screen: 'cheer',     icon: '★', label: '응원',   disabled: () => false },
  { screen: 'moodcheck', icon: '♡', label: '기분',   disabled: () => false },
  { screen: 'comfort',   icon: '🤍', label: '위로',   disabled: () => false },
  { screen: 'talk',      icon: '💬', label: '대화',   disabled: () => false },
  { screen: 'gratitude', icon: '📔', label: '일기',   disabled: () => false },
  { screen: 'breathing', icon: '~', label: '호흡',   disabled: (s) => s },
  { screen: 'stretching',icon: '+', label: '스트레칭', disabled: (s) => s },
  { screen: 'minigame',  icon: '▶', label: '게임',   disabled: (s, c) => s || !c },
  { screen: 'donation',  icon: '♡', label: '후원',   disabled: () => false },
];

export default function Widget() {
  const [screen, setScreen] = useState<Screen>('main');
  const [minimized, setMinimized] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const {
    level, exp, expToNext, intimacy,
    loadFromStorage, tickDecay,
    duckName, background,
    setDuckName, setBackground,
    feed, play, sleep, wakeUp, isSleeping, canPlayMiniGame,
  } = useGameStore();

  // drag state — right/bottom offset
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ mouseX: 0, mouseY: 0, posX: 0, posY: 0 });
  const widgetRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { loadFromStorage(); }, [loadFromStorage]);

  useEffect(() => {
    const interval = setInterval(tickDecay, 30000);
    return () => clearInterval(interval);
  }, [tickDecay]);

  const startEditName = () => {
    setNameInput(duckName);
    setEditingName(true);
    setTimeout(() => nameInputRef.current?.focus(), 0);
  };

  const commitName = () => {
    setEditingName(false);
    setDuckName(nameInput.trim());
  };

  const cycleBackground = useCallback(() => {
    const idx = BACKGROUNDS.indexOf(background);
    setBackground(BACKGROUNDS[(idx + 1) % BACKGROUNDS.length]);
  }, [background, setBackground]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).tagName === 'INPUT') return;
    setIsDragging(true);
    dragStart.current = { mouseX: e.clientX, mouseY: e.clientY, posX: position.x, posY: position.y };
    e.preventDefault();
  }, [position]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).tagName === 'INPUT') return;
    const touch = e.touches[0];
    setIsDragging(true);
    dragStart.current = { mouseX: touch.clientX, mouseY: touch.clientY, posX: position.x, posY: position.y };
  }, [position]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (clientX: number, clientY: number) => {
      const deltaX = dragStart.current.mouseX - clientX;
      const deltaY = dragStart.current.mouseY - clientY;
      const widget = widgetRef.current;
      const maxX = window.innerWidth - (widget?.offsetWidth || 300) - 4;
      const maxY = window.innerHeight - (widget?.offsetHeight || 560) - 4;
      setPosition({
        x: Math.max(0, Math.min(maxX, dragStart.current.posX + deltaX)),
        y: Math.max(0, Math.min(maxY, dragStart.current.posY + deltaY)),
      });
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX, e.touches[0].clientY);
    const onEnd = () => setIsDragging(false);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onEnd);
    document.addEventListener('touchmove', onTouchMove);
    document.addEventListener('touchend', onEnd);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onEnd);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onEnd);
    };
  }, [isDragging]);

  if (minimized) {
    return (
      <button
        className={styles.minimizedBtn}
        style={{ right: position.x, bottom: position.y }}
        onClick={() => setMinimized(false)}
      >
        <span className={styles.miniIcon}>🐤</span>
        <span className={styles.miniLabel}>오꿈이 키우기</span>
      </button>
    );
  }

  const expPercent = expToNext > 0 ? (exp / expToNext) * 100 : 0;
  const clampedLevel = Math.min(level, 20);

  // map current screen to DuckCharacter activity
  const activityMap: Record<Screen, DuckCharacterProps['currentActivity']> = {
    main:       null,
    breathing:  'breathing',
    stretching: 'stretching',
    minigame:   'minigame',
    donation:   null,
    cheer:      null,
    moodcheck:  null,
    comfort:    null,
    talk:       null,
    gratitude:  null,
  };

  const toggleScreen = (s: Screen) => setScreen(prev => prev === s ? 'main' : s);

  return (
    <div
      ref={widgetRef}
      className={`${styles.device} ${isDragging ? styles.dragging : ''}`}
      style={{ right: position.x, bottom: position.y }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* 케이스 상단 */}
      <div className={styles.deviceTop}>
        <span className={styles.brandName}>오꿈이 키우기</span>
        <button className={styles.minimizeBtn} onClick={() => setMinimized(true)}>－</button>
      </div>

      {/* LCD 화면 */}
      <div className={styles.screen}>
        {/* CSS gradient 배경 — 항상 표시됨 */}
        <div
          className={styles.screenBg}
          style={{ background: BG_GRADIENTS[background] }}
        />

        <div className={styles.screenInner}>
          {/* 이름 바 */}
          <div className={styles.nameBar}>
            {editingName ? (
              <input
                ref={nameInputRef}
                className={styles.duckNameInput}
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onBlur={commitName}
                onKeyDown={e => { if (e.key === 'Enter') commitName(); }}
                maxLength={8}
              />
            ) : (
              <span className={styles.duckNameDisplay} onClick={startEditName}>
                {duckName}<span className={styles.editIcon}>✏</span>
              </span>
            )}
            <button className={styles.bgBtn} onClick={cycleBackground} title="배경 변경">
              {BG_ICONS[background]}
            </button>
          </div>

          {/* 메인 화면 */}
          {screen === 'main' && (
            <>
              <MessageBubble />
              <DuckCharacter currentActivity={activityMap[screen]} />
              <StatusBars />
            </>
          )}

          {/* 서브 화면 overlays */}
          {screen === 'breathing'  && <Breathing  onClose={() => setScreen('main')} />}
          {screen === 'stretching' && <Stretching onClose={() => setScreen('main')} />}
          {screen === 'minigame'   && <MiniGame   onClose={() => setScreen('main')} />}
          {screen === 'donation'   && <Donation   onClose={() => setScreen('main')} />}
          {screen === 'cheer'      && <Cheer      onClose={() => setScreen('main')} />}
          {screen === 'moodcheck'  && <MoodCheck  onClose={() => setScreen('main')} />}
          {screen === 'comfort'    && <Comfort    onClose={() => setScreen('main')} />}
          {screen === 'talk'       && <Talk       onClose={() => setScreen('main')} />}
          {screen === 'gratitude'  && <Gratitude  onClose={() => setScreen('main')} />}

          {/* 레벨 */}
          <div className={styles.levelArea}>
            <LevelIndicator level={level} clampedLevel={clampedLevel} />
            <span className={styles.levelLabel}>Lv.{level}</span>
          </div>

          {/* EXP 바 */}
          <div className={styles.expBarContainer}>
            <div className={styles.expBar} style={{ width: `${expPercent}%` }} />
          </div>

          {/* 친밀도 */}
          <div className={styles.intimacyRow}>
            <span className={styles.intimacyText}>
              {'♥'.repeat(Math.floor(intimacy / 20))}{'♡'.repeat(5 - Math.floor(intimacy / 20))}
            </span>
          </div>
        </div>
      </div>

      {/* 물리 버튼 영역 */}
      <div className={styles.deviceBottom}>
        {/* 메인 3버튼 */}
        <div className={styles.mainBtns}>
          <button className={styles.physicalBtn} onClick={() => feed()} disabled={isSleeping}>
            <span className={styles.btnIcon}>🍞</span>
            <span className={styles.btnLabel}>밥</span>
          </button>
          <button className={styles.physicalBtn} onClick={() => play()} disabled={isSleeping}>
            <span className={styles.btnIcon}>🎵</span>
            <span className={styles.btnLabel}>놀기</span>
          </button>
          <button className={styles.physicalBtn} onClick={() => isSleeping ? wakeUp() : sleep()}>
            <span className={styles.btnIcon}>{isSleeping ? '☀️' : '🌙'}</span>
            <span className={styles.btnLabel}>{isSleeping ? '깨우기' : '잠'}</span>
          </button>
        </div>

        {/* 3×3 서브 버튼 그리드 */}
        <div className={styles.subGrid}>
          {SUB_BTNS.map(btn => (
            <button
              key={btn.screen}
              className={`${styles.subBtn} ${screen === btn.screen ? styles.subBtnActive : ''}`}
              onClick={() => toggleScreen(btn.screen)}
              disabled={btn.disabled ? btn.disabled(isSleeping, canPlayMiniGame()) : false}
            >
              <span className={styles.subIcon}>{btn.icon}</span>
              <span className={styles.subLabel}>{btn.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// helper type for DuckCharacter prop
type DuckCharacterProps = {
  currentActivity?: 'breathing' | 'stretching' | 'minigame' | 'eating' | null;
};
