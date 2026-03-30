import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './Comfort.module.css';

interface ComfortProps {
  onClose: () => void;
}

const MESSAGES = [
  { msg: '괜찮아꽥. 충분히 잘 하고 있어꽥 🤍', duck: '쓰다듬어주기' },
  { msg: '힘든 게 당연해꽥. 쉬어가도 돼꽥! 오꿈이가 옆에 있을게꽥.', duck: '쓰다듬어주기' },
  { msg: '오늘 그냥 존재해 준 것만으로도 충분해꽥 🌿', duck: '그냥 그럼' },
  { msg: '울어도 괜찮아꽥. 오꿈이가 다 받아줄게꽥 🤍', duck: '슬퍼' },
  { msg: '지금 네 마음이 소중해꽥. 무리하지 마꽥!', duck: '쓰다듬어주기' },
  { msg: '넌 혼자가 아니야꽥! 오꿈이가 꽉 안아줄게꽥 🫂', duck: '사랑해' },
  { msg: '잠깐 멈춰도 괜찮아꽥. 쉬어가는 것도 용기야꽥!', duck: '에너지 끌어올리기' },
];

export default function Comfort({ onClose }: ComfortProps) {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * MESSAGES.length));
  const [duckFailed, setDuckFailed] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const addExp = useGameStore(s => s.addExp);

  const next = () => {
    addExp(3);
    setIdx(i => {
      let next = Math.floor(Math.random() * MESSAGES.length);
      if (next === i) next = (i + 1) % MESSAGES.length;
      return next;
    });
    setDuckFailed(false);
    setAnimKey(k => k + 1);
  };

  const current = MESSAGES[idx];

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>🤍 위로받기 🤍</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>
        <div className={styles.body}>
          <div key={animKey} className={styles.duckWrap}>
            {duckFailed
              ? <div className={styles.duckFallback}>🐥</div>
              : <img
                  src={encodeURI(`/ducks/${current.duck}.png`)}
                  className={styles.duckImg}
                  alt="오꿈이"
                  onError={() => setDuckFailed(true)}
                />
            }
          </div>
          <div key={`msg-${animKey}`} className={styles.message}>
            {current.msg}
          </div>
          <div className={styles.hug}>🫂</div>
          <button className={styles.nextBtn} onClick={next}>
            한 마디 더 듣기 💛
          </button>
        </div>
      </div>
    </div>
  );
}
