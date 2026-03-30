import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { getMessage } from '../../data/messages';
import styles from './MessageBubble.module.css';

export default function MessageBubble() {
  const { mood, hunger, isSleeping, intimacy } = useGameStore();
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const updateMessage = () => {
      setVisible(false);
      setTimeout(() => {
        setMessage(getMessage({ mood, hunger, isSleeping, intimacy }));
        setVisible(true);
      }, 300);
    };

    updateMessage();
    const interval = setInterval(updateMessage, 8000);
    return () => clearInterval(interval);
  }, [mood, hunger, isSleeping, intimacy]);

  return (
    <div className={`${styles.bubble} ${visible ? styles.visible : styles.hidden}`}>
      <div className={styles.text}>{message}</div>
      <div className={styles.tail} />
    </div>
  );
}
