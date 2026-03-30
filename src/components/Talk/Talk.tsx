import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './Talk.module.css';

interface TalkProps {
  onClose: () => void;
}

const QUESTIONS = [
  '오늘 가장 좋았던 순간은 뭐야? 🌟',
  '지금 네 기분을 색깔로 표현하면 어떤 색이야? 🎨',
  '최근에 스스로 칭찬해준 적 있어? 🏅',
  '지금 가장 하고 싶은 게 뭐야? ✨',
  '오늘 누군가에게 고마웠던 적 있어? 🤍',
  '지금 몸 어디 불편하거나 긴장된 곳 있어? 🌿',
  '요즘 즐거운 일이 있어? 🎉',
  '오늘 나를 위해 한 가지를 한다면? 💛',
  '지금 이 순간, 뭐가 가장 신경 쓰여? 🌙',
  '최근에 한 번이라도 진심으로 웃은 적 있어? 😄',
  '나 자신에게 하고 싶은 말이 있어? 💬',
  '오늘 밥은 맛있게 먹었어꽥? 🍽️',
];

export default function Talk({ onClose }: TalkProps) {
  const [qIdx, setQIdx] = useState(() => Math.floor(Math.random() * QUESTIONS.length));
  const [answered, setAnswered] = useState(false);
  const [duckFailed, setDuckFailed] = useState(false);
  const addExp = useGameStore(s => s.addExp);

  const nextQ = () => {
    addExp(5);
    setAnswered(false);
    setDuckFailed(false);
    setQIdx(i => {
      let next = Math.floor(Math.random() * QUESTIONS.length);
      if (next === i) next = (i + 1) % QUESTIONS.length;
      return next;
    });
  };

  const markAnswered = () => {
    if (!answered) addExp(10);
    setAnswered(true);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>💬 대화하기 💬</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>
        <div className={styles.body}>
          <div className={styles.duckWrap}>
            {duckFailed
              ? <div className={styles.duckFallback}>🐤</div>
              : <img
                  src={encodeURI('/ducks/기웃기웃.png')}
                  className={styles.duckImg}
                  alt="오꿈이"
                  onError={() => setDuckFailed(true)}
                />
            }
          </div>
          <div className={styles.bubble}>
            <div className={styles.bubbleTail} />
            <p className={styles.question}>{QUESTIONS[qIdx]}</p>
          </div>
          {!answered ? (
            <button className={styles.answerBtn} onClick={markAnswered}>
              생각해봤어! (+10 EXP)
            </button>
          ) : (
            <div className={styles.answered}>
              <div className={styles.thanks}>고마워꽥! 오꿈이도 같이 생각했꽥 💛</div>
            </div>
          )}
          <button className={styles.nextBtn} onClick={nextQ}>
            다른 질문 (+5 EXP)
          </button>
        </div>
      </div>
    </div>
  );
}
