import styles from './Icon.module.scss';
import { iconsData } from './icons';

interface IconProps {
  name: keyof typeof iconsData;
  variant?: 'desktop' | 'mobile';
  className?: string;
  onClick?: () => void;
}

export const Icon = ({ name, variant = 'desktop', className, onClick }: IconProps) => {
  return (
    <div 
      className={`${styles.iconWrapper} ${styles[variant]} ${className || ''}`}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        dangerouslySetInnerHTML={{ __html: iconsData[name] }}
      />
    </div>
  );
};