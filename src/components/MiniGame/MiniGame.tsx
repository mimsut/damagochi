import { useState, useEffect, useCallback } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './MiniGame.module.css';

interface MiniGameProps {
  onClose: () => void;
}

type Phase = 'ready' | 'playing' | 'done';

interface Bread {
  id: number;
  x: number;
  y: number;
  visible: boolean;
}

const GAME_DURATION = 15; // 15초

export default function MiniGame({ onClose }: MiniGameProps) {
  const [phase, setPhase] = useState<Phase>('ready');
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(GAME_DURATION);
  const [breads, setBreads] = useState<Bread[]>([]);
  const [nextId, setNextId] = useState(0);
  const miniGameComplete = useGameStore(s => s.miniGameComplete);

  const spawnBread = useCallback(() => {
    const id = nextId;
    setNextId(n => n + 1);
    const bread: Bread = {
      id,
      x: 10 + Math.random() * 75,
      y: 10 + Math.random() * 65,
      visible: true,
    };
    setBreads(prev => [...prev.filter(b => b.visible).slice(-5), bread]);
  }, [nextId]);

  const startGame = () => {
    setPhase('playing');
    setScore(0);
    setTimer(GAME_DURATION);
    setBreads([]);
    setNextId(0);
  };

  // 타이머
  useEffect(() => {
    if (phase !== 'playing') return;
    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          setPhase('done');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // 빵 생성
  useEffect(() => {
    if (phase !== 'playing') return;
    spawnBread();
    const interval = setInterval(spawnBread, 800);
    return () => clearInterval(interval);
  }, [phase, spawnBread]);

  // 게임 종료 시 보상
  useEffect(() => {
    if (phase === 'done' && score > 0) {
      miniGameComplete(score);
    }
  }, [phase, score, miniGameComplete]);

  const clickBread = (id: number) => {
    setBreads(prev => prev.map(b => b.id === id ? { ...b, visible: false } : b));
    setScore(s => s + 1);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>▶ 빵 잡기 게임 ▶</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>

        {phase === 'ready' && (
          <div className={styles.readyArea}>
            <div className={styles.readyIcon}>◈</div>
            <p className={styles.readyTitle}>빵 잡기!</p>
            <p className={styles.readyDesc}>
              {GAME_DURATION}초 안에 빵을 최대한 많이 클릭하세요!
            </p>
            <button className={styles.startBtn} onClick={startGame}>
              시작!
            </button>
          </div>
        )}

        {phase === 'playing' && (
          <div className={styles.gameArea}>
            <div className={styles.gameHud}>
              <span>점수: {score}</span>
              <span>{timer}초</span>
            </div>
            <div className={styles.field}>
              {breads.filter(b => b.visible).map(bread => (
                <button
                  key={bread.id}
                  className={styles.bread}
                  style={{ left: `${bread.x}%`, top: `${bread.y}%` }}
                  onClick={() => clickBread(bread.id)}
                >
                  ◈
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'done' && (
          <div className={styles.doneArea}>
            <div className={styles.doneIcon}>♪</div>
            <div className={styles.doneTitle}>게임 끝!</div>
            <div className={styles.scoreDisplay}>
              <span className={styles.scoreLabel}>점수</span>
              <span className={styles.scoreValue}>{score}</span>
            </div>
            <div className={styles.scoreComment}>
              {score >= 15 ? '대단하닭꽥~! 최고닭!' :
               score >= 10 ? '잘했닭꽥~!' :
               score >= 5 ? '괜찮닭꽥! 다음에 더 잘하자!' :
               '다음엔 더 잘할 수 있닭꽥!'}
            </div>
            <button className={styles.doneBtn} onClick={onClose}>
              돌아가기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
