import { useGameStore } from '../../store/useGameStore';
import styles from './StatusBars.module.css';

interface BarProps {
  label: string;
  value: number;
  color: string;
  icon: string;
}

function PixelBar({ label, value, color, icon }: BarProps) {
  const blocks = 10;
  const filled = Math.round((value / 100) * blocks);

  return (
    <div className={styles.barRow}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
      <div className={styles.barContainer}>
        {Array.from({ length: blocks }, (_, i) => (
          <div
            key={i}
            className={styles.block}
            style={{
              background: i < filled ? color : '#2a2a3e',
              borderColor: i < filled ? color : '#3a3a4e',
            }}
          />
        ))}
      </div>
      <span className={styles.value}>{Math.round(value)}%</span>
    </div>
  );
}

export default function StatusBars() {
  const { hunger, health, happiness } = useGameStore();

  return (
    <div className={styles.container}>
      <PixelBar label="HP" value={health} color="#4ade80" icon="♥" />
      <PixelBar label="FUN" value={happiness} color="#60a5fa" icon="★" />
      <PixelBar label="EAT" value={hunger} color="#fbbf24" icon="◆" />
    </div>
  );
}
