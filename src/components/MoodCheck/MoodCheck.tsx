import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './MoodCheck.module.css';

interface MoodCheckProps {
  onClose: () => void;
}

const MOODS = [
  { key: 'happy',   label: '행복해요',    emoji: '😊' },
  { key: 'tired',   label: '피곤해요',    emoji: '😴' },
  { key: 'sad',     label: '슬퍼요',      emoji: '😢' },
  { key: 'angry',   label: '화나요',      emoji: '😤' },
  { key: 'anxious', label: '불안해요',    emoji: '😰' },
  { key: 'normal',  label: '그냥 그래요', emoji: '😐' },
];

const RESPONSES: Record<string, { msg: string; duck: string }> = {
  happy:   { msg: '오꿈이도 덩달아 행복해꽥! 오늘 같이 신나게 지내자꽥! 🌟', duck: '완전 좋아' },
  tired:   { msg: '오늘 많이 고생했겠다꽥... 잠깐이라도 쉬어가꽥! 🛌', duck: '지침' },
  sad:     { msg: '많이 힘들지꽥? 오꿈이가 옆에 있을게꽥 🤍 울어도 괜찮아꽥.', duck: '슬퍼' },
  angry:   { msg: '화나는 건 당연해꽥! 깊게 숨 한 번 쉬어볼까꽥? 💨', duck: '화나서 돌 던지고 싶을 때' },
  anxious: { msg: '불안할 때일수록 지금 이 순간에 집중해꽥! 오꿈이가 같이 있어꽥 🌿', duck: '에너지 끌어올리기' },
  normal:  { msg: '그럴 때도 있지꽥~ 오꿈이는 항상 여기 있을게꽥! 뭐든 말해꽥!', duck: '그냥 그럼' },
};

export default function MoodCheck({ onClose }: MoodCheckProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [duckFailed, setDuckFailed] = useState(false);
  const addExp = useGameStore(s => s.addExp);

  const pick = (key: string) => {
    if (!selected) addExp(5);
    setSelected(key);
    setDuckFailed(false);
  };

  const response = selected ? RESPONSES[selected] : null;

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>♡ 기분 체크 ♡</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>
        <div className={styles.body}>
          {!selected ? (
            <>
              <div className={styles.question}>지금 기분이 어때꽥?</div>
              <div className={styles.grid}>
                {MOODS.map(m => (
                  <button key={m.key} className={styles.moodBtn} onClick={() => pick(m.key)}>
                    <span className={styles.moodEmoji}>{m.emoji}</span>
                    <span className={styles.moodLabel}>{m.label}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className={styles.response}>
              <div className={styles.duckWrap}>
                {duckFailed
                  ? <div className={styles.duckFallback}>🐤</div>
                  : <img
                      src={encodeURI(`/ducks/${response!.duck}.png`)}
                      className={styles.duckImg}
                      alt="오꿈이"
                      onError={() => setDuckFailed(true)}
                    />
                }
              </div>
              <div className={styles.responseMsg}>{response!.msg}</div>
              <button className={styles.retryBtn} onClick={() => { setSelected(null); setDuckFailed(false); }}>
                다시 선택하기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
