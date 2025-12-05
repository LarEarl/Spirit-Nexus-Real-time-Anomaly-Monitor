import { Spirit } from '@/shared/types/spirit';
import { ThreatBadge } from '@/shared/ui/ThreatBadge';
import { Button } from '@/shared/ui/Button';
import styles from './SpiritCard.module.scss';

interface SpiritCardProps {
  spirit: Spirit;
  onCapture: (id: string) => void;
  isCapturing?: boolean;
}

export function SpiritCard({ spirit, onCapture, isCapturing = false }: SpiritCardProps) {
  const isCaptured = spirit.status === 'Captured';
  
  return (
    <div className={`${styles.card} ${isCaptured ? styles.captured : ''}`}>
      <div className={styles.header}>
        <h3 className={styles.name}>{spirit.name}</h3>
        <ThreatBadge level={spirit.threatLevel} />
      </div>
      
      <div className={styles.info}>
        <div className={styles.infoItem}>
          <span className={styles.label}>Location:</span>
          <span className={styles.value}>{spirit.location}</span>
        </div>
        
        <div className={styles.infoItem}>
          <span className={styles.label}>Status:</span>
          <span className={`${styles.status} ${styles[spirit.status.toLowerCase()]}`}>
            {spirit.status}
          </span>
        </div>
      </div>
      
      <div className={styles.actions}>
        <Button
          variant="primary"
          size="medium"
          onClick={() => onCapture(spirit.id)}
          disabled={isCaptured || isCapturing}
          isLoading={isCapturing}
        >
          {isCaptured ? 'Captured' : 'Capture'}
        </Button>
      </div>
    </div>
  );
}
