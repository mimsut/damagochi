import { useState, useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { STRETCH_ROUTINES, type StretchRoutine } from '../../data/stretches';
import styles from './Stretching.module.css';

interface StretchingProps {
  onClose: () => void;
}

type Phase = 'select' | 'active' | 'done';

export default function Stretching({ onClose }: StretchingProps) {
  const [phase, setPhase] = useState<Phase>('select');
  const [routine, setRoutine] = useState<StretchRoutine | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  const stretchingComplete = useGameStore(s => s.stretchingComplete);

  const startRoutine = (r: StretchRoutine) => {
    setRoutine(r);
    setStepIndex(0);
    setTimer(r.steps[0].duration);
    setPhase('active');
  };

  useEffect(() => {
    if (phase !== 'active' || !routine) return;

    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          const nextStep = stepIndex + 1;
          if (nextStep >= routine.steps.length) {
            setPhase('done');
            stretchingComplete();
            return 0;
          }
          setStepIndex(nextStep);
          return routine.steps[nextStep].duration;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, stepIndex, routine, stretchingComplete]);

  const currentStep = routine?.steps[stepIndex];

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>+ 스트레칭 가이드 +</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>

        {phase === 'select' && (
          <div className={styles.selectArea}>
            <p className={styles.title}>부위를 선택하세요</p>
            <div className={styles.routineList}>
              {STRETCH_ROUTINES.map(r => (
                <button
                  key={r.name}
                  className={styles.routineBtn}
                  onClick={() => startRoutine(r)}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'active' && currentStep && routine && (
          <div className={styles.activeArea}>
            <div className={styles.routineName}>{routine.name}</div>
            <div className={styles.stepProgress}>
              {stepIndex + 1} / {routine.steps.length}
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepName}>{currentStep.name}</div>
              <div className={styles.instruction}>{currentStep.instruction}</div>
            </div>

            <div className={styles.timerDisplay}>{timer}</div>

            <div className={styles.progressBar}>
              {routine.steps.map((_, i) => (
                <div
                  key={i}
                  className={styles.progressBlock}
                  style={{
                    background: i < stepIndex ? '#4ade80' : i === stepIndex ? '#fbbf24' : '#2a2a3e',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {phase === 'done' && (
          <div className={styles.doneArea}>
            <div className={styles.doneIcon}>+</div>
            <div className={styles.doneText}>스트레칭 완료!</div>
            <div className={styles.doneSubtext}>몸이 한결 가벼워졌꽥꽥~!</div>
            <button className={styles.doneBtn} onClick={onClose}>돌아가기</button>
          </div>
        )}
      </div>
    </div>
  );
}
