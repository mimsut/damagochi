import { useState, useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './Gratitude.module.css';

interface GratitudeProps {
  onClose: () => void;
}

const STORAGE_KEY = 'damaquack-gratitude';
const MAX_ENTRIES = 5;

const FEEDBACK = [
  '기록해줘서 고마워꽥! 그 마음이 소중해꽥 🌟',
  '감사함을 느끼는 너가 정말 멋져꽥! 💛',
  '오꿈이도 같이 감사할게꽥! 꽥꽥~',
  '작은 감사가 쌓이면 큰 행복이 돼꽥! 🌈',
  '오늘도 좋은 것을 찾아줘서 고마워꽥! 🌿',
];

function loadEntries(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* ignore */ }
  return [];
}

function saveEntries(entries: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
}

export default function Gratitude({ onClose }: GratitudeProps) {
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<string[]>(loadEntries);
  const [feedback, setFeedback] = useState('');
  const [duckFailed, setDuckFailed] = useState(false);
  const addExp = useGameStore(s => s.addExp);

  useEffect(() => {
    if (feedback) {
      const t = setTimeout(() => setFeedback(''), 3000);
      return () => clearTimeout(t);
    }
  }, [feedback]);

  const save = () => {
    const text = input.trim();
    if (!text) return;
    const next = [text, ...entries].slice(0, MAX_ENTRIES);
    setEntries(next);
    saveEntries(next);
    setInput('');
    setFeedback(FEEDBACK[Math.floor(Math.random() * FEEDBACK.length)]);
    addExp(15);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>📔 감사 일기 📔</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>
        <div className={styles.body}>
          <div className={styles.duckRow}>
            {duckFailed
              ? <span style={{ fontSize: 28 }}>🐤</span>
              : <img
                  src={encodeURI('/ducks/똘망똘망.png')}
                  className={styles.duckImg}
                  alt="오꿈이"
                  onError={() => setDuckFailed(true)}
                />
            }
            <div className={styles.prompt}>오늘 감사한 일은 뭐야꽥?</div>
          </div>

          <div className={styles.inputRow}>
            <textarea
              className={styles.textarea}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="오늘 감사한 것을 써봐꽥..."
              rows={2}
              maxLength={80}
            />
            <button className={styles.saveBtn} onClick={save} disabled={!input.trim()}>
              저장
            </button>
          </div>

          {feedback && <div className={styles.feedback}>{feedback}</div>}

          {entries.length > 0 && (
            <div className={styles.entries}>
              <div className={styles.entriesTitle}>최근 감사 기록</div>
              {entries.map((e, i) => (
                <div key={i} className={styles.entry}>
                  <span className={styles.entryNum}>{i + 1}</span>
                  <span className={styles.entryText}>{e}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
