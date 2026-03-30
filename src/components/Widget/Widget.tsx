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
import styles from './Widget.module.css';

type Screen = 'main' | 'breathing' | 'stretching' | 'minigame' | 'donation';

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

  // 드래그 상태
  const [position, setPosition] = useState({ x: 20, y: 20 }); // right, bottom 기준
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ mouseX: 0, mouseY: 0, posX: 0, posY: 0 });
  const widgetRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // 초기 로드
  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  // 상태 감소 틱 (30초마다)
  useEffect(() => {
    const interval = setInterval(tickDecay, 30000);
    return () => clearInterval(interval);
  }, [tickDecay]);

  // 이름 편집 시작
  const startEditName = () => {
    setNameInput(duckName);
    setEditingName(true);
    setTimeout(() => nameInputRef.current?.focus(), 0);
  };

  const commitName = () => {
    setEditingName(false);
    setDuckName(nameInput.trim());
  };

  // 배경 순환
  const cycleBackground = useCallback(() => {
    const idx = BACKGROUNDS.indexOf(background);
    const next = BACKGROUNDS[(idx + 1) % BACKGROUNDS.length];
    setBackground(next);
  }, [background, setBackground]);

  // 드래그 시작 (마우스)
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).tagName === 'INPUT') return;
    setIsDragging(true);
    dragStart.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      posX: position.x,
      posY: position.y,
    };
    e.preventDefault();
  }, [position]);

  // 드래그 시작 (터치)
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).tagName === 'INPUT') return;
    const touch = e.touches[0];
    setIsDragging(true);
    dragStart.current = {
      mouseX: touch.clientX,
      mouseY: touch.clientY,
      posX: position.x,
      posY: position.y,
    };
  }, [position]);

  // 드래그 이동 + 종료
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
  const bgUrl = `/backgrounds/bg_${background}.png`;

  return (
    <div
      ref={widgetRef}
      className={`${styles.device} ${isDragging ? styles.dragging : ''}`}
      style={{ right: position.x, bottom: position.y }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* 케이스 상단 브랜드 영역 */}
      <div className={styles.deviceTop}>
        <span className={styles.brandName}>오꿈이 키우기</span>
        <button className={styles.minimizeBtn} onClick={() => setMinimized(true)}>－</button>
      </div>

      {/* LCD 화면 */}
      <div className={styles.screen}>
        {/* 배경 이미지 */}
        <div
          className={styles.screenBg}
          style={{ backgroundImage: `url(${bgUrl})` }}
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
                {duckName}
                <span className={styles.editIcon}>✏</span>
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
              <DuckCharacter />
              <StatusBars />
            </>
          )}

          {/* 서브 화면들 (overlay가 screenInner를 덮음) */}
          {screen === 'breathing' && <Breathing onClose={() => setScreen('main')} />}
          {screen === 'stretching' && <Stretching onClose={() => setScreen('main')} />}
          {screen === 'minigame' && <MiniGame onClose={() => setScreen('main')} />}
          {screen === 'donation' && <Donation onClose={() => setScreen('main')} />}

          {/* 레벨 영역 */}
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
          <button
            className={styles.physicalBtn}
            onClick={() => { feed(); }}
            disabled={isSleeping}
          >
            <span className={styles.btnIcon}>🍞</span>
            <span className={styles.btnLabel}>밥</span>
          </button>
          <button
            className={styles.physicalBtn}
            onClick={() => { play(); }}
            disabled={isSleeping}
          >
            <span className={styles.btnIcon}>🎵</span>
            <span className={styles.btnLabel}>놀기</span>
          </button>
          <button
            className={styles.physicalBtn}
            onClick={() => { isSleeping ? wakeUp() : sleep(); }}
          >
            <span className={styles.btnIcon}>{isSleeping ? '☀️' : '🌙'}</span>
            <span className={styles.btnLabel}>{isSleeping ? '깨우기' : '잠'}</span>
          </button>
        </div>

        {/* 서브 액션 버튼들 */}
        <div className={styles.subBtns}>
          <button
            className={styles.subBtn}
            onClick={() => setScreen(screen === 'breathing' ? 'main' : 'breathing')}
            disabled={isSleeping}
          >
            ~ 심호흡
          </button>
          <button
            className={styles.subBtn}
            onClick={() => setScreen(screen === 'stretching' ? 'main' : 'stretching')}
            disabled={isSleeping}
          >
            + 스트레칭
          </button>
          <button
            className={styles.subBtn}
            onClick={() => setScreen(screen === 'minigame' ? 'main' : 'minigame')}
            disabled={isSleeping || !canPlayMiniGame()}
          >
            ▶ 게임
          </button>
          <button
            className={styles.subBtn}
            onClick={() => setScreen(screen === 'donation' ? 'main' : 'donation')}
          >
            ♡ 후원
          </button>
        </div>
      </div>
    </div>
  );
}
