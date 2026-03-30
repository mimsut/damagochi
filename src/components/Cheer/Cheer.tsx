import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './Cheer.module.css';

interface CheerProps {
  onClose: () => void;
}

const CHEERS = [
  { msg: '오늘도 최선을 다한 너를 응원해꽥! 💪', duck: '파이팅' },
  { msg: '네가 있어서 세상이 더 빛나꽥! ✨', duck: '완전 좋아' },
  { msg: '힘내꽥! 오꿈이가 항상 응원할게꽥!', duck: '응원' },
  { msg: '오늘도 잘 하고 있어꽥! 🌟', duck: '따봉' },
  { msg: '포기하지 마꽥! 반드시 해낼 수 있어꽥!', duck: '파이팅' },
  { msg: '작은 것도 충분히 대단한 거야꽥!', duck: '축하해' },
  { msg: '지금 이 순간도 이미 잘 하고 있어꽥~', duck: '완전 좋아' },
  { msg: '넌 분명히 해낼 수 있어꽥! 믿어꽥!', duck: '응원' },
  { msg: '오늘 하루도 수고했어꽥! 스스로 칭찬해꽥 🌈', duck: '따봉' },
];

export default function Cheer({ onClose }: CheerProps) {
  const [cheer, setCheer] = useState(() => CHEERS[Math.floor(Math.random() * CHEERS.length)]);
  const [shown, setShown] = useState(true);
  const [duckFailed, setDuckFailed] = useState(false);
  const addExp = useGameStore(s => s.addExp);

  const draw = () => {
    addExp(5);
    setShown(false);
    setTimeout(() => {
      setCheer(CHEERS[Math.floor(Math.random() * CHEERS.length)]);
      setDuckFailed(false);
      setShown(true);
    }, 120);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>★ 응원받기 ★</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>
        <div className={styles.body}>
          <div className={`${styles.duckWrap} ${shown ? styles.fadeIn : styles.fadeOut}`}>
            {duckFailed
              ? <div className={styles.duckFallback}>🐤</div>
              : <img
                  src={encodeURI(`/ducks/${cheer.duck}.png`)}
                  className={styles.duckImg}
                  alt="오꿈이"
                  onError={() => setDuckFailed(true)}
                />
            }
          </div>
          <div className={`${styles.message} ${shown ? styles.fadeIn : styles.fadeOut}`}>
            {cheer.msg}
          </div>
          <button className={styles.drawBtn} onClick={draw}>
            다른 응원 받기 🎲
          </button>
          <div className={styles.hint}>클릭할 때마다 +5 EXP</div>
        </div>
      </div>
    </div>
  );
}
