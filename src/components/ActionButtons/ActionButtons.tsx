import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './ActionButtons.module.css';

interface ActionButtonProps {
  label: string;
  icon: string;
  onClick: () => void;
  disabled?: boolean;
}

function PixelButton({ label, icon, onClick, disabled }: ActionButtonProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      className={`${styles.button} ${pressed ? styles.pressed : ''} ${disabled ? styles.disabled : ''}`}
      onClick={() => {
        if (disabled) return;
        setPressed(true);
        onClick();
        setTimeout(() => setPressed(false), 150);
      }}
      disabled={disabled}
    >
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}

interface ActionButtonsProps {
  onBreathing: () => void;
  onStretching: () => void;
  onMiniGame: () => void;
  onDonation: () => void;
}

export default function ActionButtons({ onBreathing, onStretching, onMiniGame, onDonation }: ActionButtonsProps) {
  const { feed, play, sleep, wakeUp, isSleeping, canPlayMiniGame } = useGameStore();

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <PixelButton label="밥" icon="◈" onClick={feed} disabled={isSleeping} />
        <PixelButton label="놀기" icon="♪" onClick={play} disabled={isSleeping} />
        <PixelButton
          label={isSleeping ? '깨우기' : '잠'}
          icon={isSleeping ? '☀' : '☽'}
          onClick={isSleeping ? wakeUp : sleep}
        />
      </div>
      <div className={styles.row}>
        <PixelButton label="심호흡" icon="~" onClick={onBreathing} disabled={isSleeping} />
        <PixelButton label="스트레칭" icon="+" onClick={onStretching} disabled={isSleeping} />
        <PixelButton
          label="게임"
          icon="▶"
          onClick={onMiniGame}
          disabled={isSleeping || !canPlayMiniGame()}
        />
      </div>
      <div className={styles.row}>
        <PixelButton label="후원" icon="♡" onClick={onDonation} />
      </div>
    </div>
  );
}
