import { useEffect } from 'react';
import styles from './Popup.module.scss';
import { Icon } from '../../shared/ui/Icon/Icon';
import { useBreakpoint } from '../../hooks/useBreakpoint';

export default function Popup({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);
  const deviceVariant = useBreakpoint();

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.content} onClick={e => e.stopPropagation()}>
        <Icon name="close" className={styles.close} variant={deviceVariant} onClick={onClose}/>
        
        <div className={styles.successIcon}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M12 20L18 26L28 14" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <p className={styles.message}>Изменения сохранены!</p>
      </div>
    </div>
  );
}