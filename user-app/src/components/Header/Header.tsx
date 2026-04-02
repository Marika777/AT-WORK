import { Link } from 'react-router-dom';
import { Icon } from '../../shared/ui/Icon/Icon';
import styles from './Header.module.scss';
import { useBreakpoint } from '../../hooks/useBreakpoint';

interface HeaderProps {
  userName: string;
  userAvatar: string;
}

export const Header = ({ userName, userAvatar }: HeaderProps) => {
  const deviceVariant = useBreakpoint();
  
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoGroup}>
        <Icon name="logo" />
        <div className={styles.logoText}>
          at-<span>work</span>
        </div>
      </Link>

      <div className={styles.actions}>
        <div className={styles.iconGroup}>
          <Icon name="heart" variant={deviceVariant}/>
          <Icon name="notification" variant={deviceVariant}/>
        </div>

        <div className={styles.profile}>
          <img src={userAvatar} alt="Profile" />
          <span>{userName}</span>
        </div>
      </div>
    </header>
  );
};