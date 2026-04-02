import { useNavigate } from 'react-router-dom';
import type { User } from '../../types';
import { useUserStore } from '../../store/useUserStore';
import styles from './UserCard.module.scss';
import { Dropdown } from '../../shared/ui/Dropdown/Dropdown';
import { Icon } from '../../shared/ui/Icon/Icon';
import { DropdownItem } from '../../shared/ui/Dropdown/DropdownItem';
import { useBreakpoint } from '../../hooks/useBreakpoint';

interface UserCardProps {
  user: User;
  isArchived: boolean;
}

export default function UserCard({ user, isArchived }: UserCardProps) {
  const navigate = useNavigate();
  const { archiveUser, unarchiveUser, hideUser } = useUserStore();
  const deviceVariant = useBreakpoint();

  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`;
  

  return (
    <div className={`${styles.card} ${isArchived ? styles.archived : ''}`}>
      <div className={styles.imageWrapper}>
        <img src={avatarUrl} alt={user.username} className={styles.avatar} />
      </div>

      <div className={styles.info}>
        <div className={styles.header}>
          <div className={styles.dropdown}>
            <h3>{user.username}</h3>

            <Dropdown
              variant={deviceVariant}
              trigger={<Icon name="menu" variant={deviceVariant}/>}
            >
              {!isArchived ? (
                <>
                  <DropdownItem variant={deviceVariant} onClick={() => navigate(`/edit/${user.id}`)}>Редактировать</DropdownItem>

                  <DropdownItem variant={deviceVariant} onClick={() => archiveUser(user.id)}>Архивировать</DropdownItem>

                  <DropdownItem variant={deviceVariant} onClick={() => hideUser(user.id)}>Скрыть</DropdownItem>
                </>
              ) : (
                <DropdownItem variant={deviceVariant} onClick={() => unarchiveUser(user.id)}>Активировать</DropdownItem> 
              )}
            </Dropdown>
          </div>

          <p className={styles.company}>{user.company.name}</p>
        </div>

        <p className={styles.city}>{user.address.city}</p>
      </div>
    </div>
  );
}