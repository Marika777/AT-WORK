import { type ButtonHTMLAttributes } from 'react';
import styles from './CategoryItem.module.scss';

interface CategoryItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  isActive?: boolean;
  variant?: 'desktop' | 'mobile';
}

export const CategoryItem = ({ 
  label, 
  isActive = false, 
  variant = 'desktop', 
  ...props 
}: CategoryItemProps) => {
  return (
    <button 
      className={`
        ${styles.category} 
        ${styles[variant]} 
        ${isActive ? styles.active : ''}
      `} 
      {...props}
    >
      {label}
    </button>
  );
};