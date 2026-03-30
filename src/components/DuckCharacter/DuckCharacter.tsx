import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { getDuckImage } from '../../data/duckSprites';
import styles from './DuckCharacter.module.css';

interface DuckCharacterProps {
  currentActivity?: 'breathing' | 'stretching' | 'minigame' | 'eating' | null;
}

// PNG 없을 때 상황별 이모지 fallback
function getFallbackEmoji(mood: string, isSleeping: boolean): string {
  if (isSleeping) return '😴';
  if (mood === 'angry') return '😤';
  if (mood === 'sad') return '😢';
  if (mood === 'happy') return '🐤';
  return '🐥';
}

export default function DuckCharacter({ currentActivity }: DuckCharacterProps) {
  const { evolutionStage, isSleeping, mood, hunger, intimacy } = useGameStore();
  const [imgFailed, setImgFailed] = useState(false);

  const imgSrc = getDuckImage({ mood, isSleeping, hunger, intimacy, currentActivity });

  // evolutionStage에 따라 이미지 크기 조정
  const sizes = [72, 88, 104, 120, 136];
  const size = sizes[evolutionStage] ?? 104;

  return (
    <div className={styles.container}>
      {imgFailed ? (
        <div
          className={`${styles.fallbackEmoji} ${isSleeping ? styles.sleeping : ''}`}
          style={{ fontSize: size * 0.7 }}
        >
          {getFallbackEmoji(mood, isSleeping)}
        </div>
      ) : (
        <img
          src={imgSrc}
          className={`${styles.duckImg} ${isSleeping ? styles.sleeping : ''}`}
          style={{ width: size, height: size }}
          alt="오꿈이"
          draggable={false}
          onError={() => setImgFailed(true)}
        />
      )}
      {isSleeping && (
        <div className={styles.sleepBubble}>
          <span className={styles.zzz}>Z</span>
          <span className={styles.zzz2}>z</span>
          <span className={styles.zzz3}>z</span>
        </div>
      )}
      {!isSleeping && mood === 'happy' && (
        <div className={styles.sparkles}>
          <span className={styles.sparkle}>✦</span>
          <span className={styles.sparkle2}>✦</span>
        </div>
      )}
      <div className={styles.shadow} />
    </div>
  );
}
