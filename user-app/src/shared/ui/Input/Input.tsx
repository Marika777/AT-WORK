import { type InputHTMLAttributes, useState } from 'react';
import { Icon } from '../Icon/Icon';
import styles from './Input.module.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  variant?: 'desktop' | 'mobile';
  error?: string;
  onClear?: () => void;
}

export const Input = ({ label, variant = 'desktop', error, value, onClear, ...props }: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const { onBlur: propsOnBlur, onFocus: propsOnFocus, ...restProps } = props;

  const isDone = !isFocused && Boolean(value && String(value).length > 0);

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    onClear?.();
  };

  return (
    <div className={`${styles.container} ${styles[variant]}`}>
      <label className={styles.label}>{label}</label>
      
      <div className={`
        ${styles.wrapper} 
        ${isFocused ? styles.active : ''} 
        ${isDone ? styles.done : ''}
      `}>
        <input
          className={styles.input}
          value={value}
          
          onFocus={(e) => {
            setIsFocused(true);
            propsOnFocus?.(e); 
          }}
          onBlur={(e) => {
            setIsFocused(false);
            propsOnBlur?.(e);
          }}
          {...restProps}
        />

        {isFocused && (
          <button 
            type="button" 
            className={styles.clearBtn} 
            onMouseDown={handleClear}
          >
            <Icon name="close" variant={variant} className={styles.clearBtnIcon}/>
          </button>
        )}
      </div>
      
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};