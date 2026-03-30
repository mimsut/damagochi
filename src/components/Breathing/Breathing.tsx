import { useState, useEffect, useCallback, useRef } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './Breathing.module.css';

interface BreathingProps {
  onClose: () => void;
}

type Phase = 'ready' | 'inhale' | 'hold' | 'exhale' | 'done';

const DURATIONS = { inhale: 4, hold: 7, exhale: 8 };
const COURSE_OPTIONS = [
  { label: '1분', cycles: 3 },
  { label: '3분', cycles: 9 },
  { label: '5분', cycles: 16 },
];

export default function Breathing({ onClose }: BreathingProps) {
  const [phase, setPhase] = useState<Phase>('ready');
  const [timer, setTimer] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [totalCycles, setTotalCycles] = useState(3);
  const [duckScale, setDuckScale] = useState(1);
  const [duckFailed, setDuckFailed] = useState(false);
  const breathingComplete = useGameStore(s => s.breathingComplete);
  const imgRef = useRef<HTMLImageElement>(null);

  const startCourse = useCallback((cycles: number) => {
    setTotalCycles(cycles);
    setCycle(0);
    setPhase('inhale');
    setTimer(DURATIONS.inhale);
  }, []);

  useEffect(() => {
    if (phase === 'ready' || phase === 'done') return;

    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          if (phase === 'inhale') {
            setPhase('hold');
            return DURATIONS.hold;
          } else if (phase === 'hold') {
            setPhase('exhale');
            return DURATIONS.exhale;
          } else if (phase === 'exhale') {
            const nextCycle = cycle + 1;
            if (nextCycle >= totalCycles) {
              setPhase('done');
              breathingComplete();
              return 0;
            }
            setCycle(nextCycle);
            setPhase('inhale');
            return DURATIONS.inhale;
          }
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, cycle, totalCycles, breathingComplete]);

  // 오리 호흡 애니메이션
  useEffect(() => {
    if (phase === 'inhale') setDuckScale(1.3);
    else if (phase === 'hold') setDuckScale(1.3);
    else if (phase === 'exhale') setDuckScale(0.9);
    else setDuckScale(1);
  }, [phase]);

  const phaseText = {
    ready: '준비',
    inhale: '들숨 (코로 들이쉬세요)',
    hold: '멈춤 (숨을 참으세요)',
    exhale: '날숨 (입으로 내쉬세요)',
    done: '완료! 수고했어꽥~!',
  };

  const phaseColor = {
    ready: '#888',
    inhale: '#4ade80',
    hold: '#fbbf24',
    exhale: '#60a5fa',
    done: '#c084fc',
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>~ 심호흡 가이드 ~</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>

        {phase === 'ready' && (
          <div className={styles.courseSelect}>
            <p className={styles.desc}>4-7-8 호흡법</p>
            <p className={styles.subdesc}>코스를 선택하세요</p>
            <div className={styles.courseButtons}>
              {COURSE_OPTIONS.map(opt => (
                <button
                  key={opt.label}
                  className={styles.courseBtn}
                  onClick={() => startCourse(opt.cycles)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase !== 'ready' && (
          <div className={styles.breathing}>
            <div
              className={styles.circle}
              style={{
                transform: `scale(${duckScale})`,
                borderColor: phaseColor[phase],
                transition: phase === 'inhale'
                  ? `transform ${DURATIONS.inhale}s ease-in`
                  : phase === 'exhale'
                  ? `transform ${DURATIONS.exhale}s ease-out`
                  : 'none',
              }}
            >
              {duckFailed
                ? <span className={styles.duckIcon}>🐤</span>
                : <img
                    ref={imgRef}
                    src={encodeURI('/ducks/에너지 끌어올리기.png')}
                    className={styles.duckImg}
                    alt="오꿈이"
                    onError={() => setDuckFailed(true)}
                  />
              }
            </div>

            <div className={styles.info}>
              <div className={styles.phaseText} style={{ color: phaseColor[phase] }}>
                {phaseText[phase]}
              </div>
              {phase !== 'done' && (
                <>
                  <div className={styles.timer}>{timer}</div>
                  <div className={styles.cycleInfo}>
                    {cycle + 1} / {totalCycles}
                  </div>
                </>
              )}
            </div>

            {phase === 'done' && (
              <button className={styles.doneBtn} onClick={onClose}>
                돌아가기
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
