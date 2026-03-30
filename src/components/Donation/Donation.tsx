import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './Donation.module.css';

interface DonationProps {
  onClose: () => void;
}

type Phase = 'qr' | 'thankyou';

export default function Donation({ onClose }: DonationProps) {
  const [phase, setPhase] = useState<Phase>('qr');
  const [duckImgFailed, setDuckImgFailed] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const { addExp } = useGameStore();

  const handleDonationComplete = () => {
    addExp(50);
    setPhase('thankyou');
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>♡ 후원하기 ♡</span>
          <button className={styles.closeBtn} onClick={onClose}>x</button>
        </div>

        {phase === 'qr' && (
          <div className={styles.content}>
            {duckImgFailed
              ? <div style={{ fontSize: 40 }}>🐤</div>
              : <img src={encodeURI('/ducks/사랑해.png')} className={styles.duckImg} alt="오꿈이" onError={() => setDuckImgFailed(true)} />
            }
            <div className={styles.desc}>오꿈이를 응원해주세요 꽥꽥!</div>
            <div className={styles.subdesc}>카메라로 QR을 스캔하면 토스 앱이 열려요</div>
            <div className={styles.qrWrapper}>
              {qrFailed
                ? <div style={{ fontSize: 13, color: '#888', textAlign: 'center', padding: 12 }}>toss-qr.png를<br/>public/ 폴더에 넣어주세요</div>
                : <img src="/toss-qr.png" className={styles.qrCode} alt="토스 QR코드" onError={() => setQrFailed(true)} />
              }
            </div>
            <div className={styles.note}>금액은 토스 앱에서 자유롭게 설정하세요</div>
            <button className={styles.completeBtn} onClick={handleDonationComplete}>
              후원 완료!
            </button>
          </div>
        )}

        {phase === 'thankyou' && (
          <div className={styles.thankyou}>
            <div className={styles.heartIcon}>♥</div>
            <div className={styles.thankTitle}>감사합니다꽥~!</div>
            <div className={styles.thankDesc}>
              따뜻한 후원 덕분에 오꿈이가 행복해꽥!
            </div>
            <div className={styles.reward}>+ EXP 50</div>
            <button className={styles.doneBtn} onClick={onClose}>돌아가기</button>
          </div>
        )}
      </div>
    </div>
  );
}
