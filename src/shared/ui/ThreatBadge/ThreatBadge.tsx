import { ThreatLevel } from '@/shared/types/spirit';
import styles from './ThreatBadge.module.scss';

interface ThreatBadgeProps {
  level: ThreatLevel;
}

export function ThreatBadge({ level }: ThreatBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[level.toLowerCase()]}`}>
      {level}
    </span>
  );
}
