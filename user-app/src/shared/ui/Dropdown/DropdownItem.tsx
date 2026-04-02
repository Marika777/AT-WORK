import { type ReactNode } from 'react';
import styles from './Dropdown.module.scss';

interface DropdownItemProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'desktop' | 'mobile';
}

export const DropdownItem = ({ children, onClick, variant = 'desktop' }: DropdownItemProps) => {
  return (
    <div 
      className={`${styles.item} ${styles[variant]}`} 
      onClick={onClick}
    >
      {children}
    </div>
  );
};