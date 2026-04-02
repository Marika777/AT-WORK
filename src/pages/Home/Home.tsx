import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useUserStore } from '../../store/useUserStore';
import UserCard from '../../components/UserCard/UserCard';
import styles from './Home.module.scss';

const fetchUsers = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await res.json();
  return data.slice(0, 6);
};

export default function Home() {
  const { users, archivedUsers, setUsers } = useUserStore();
  const { data, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    enabled: users.length === 0 && archivedUsers.length === 0
  });

  useEffect(() => {
    if (data) setUsers(data);
  }, [data, setUsers]);

  if (isLoading) return <div className="loader">Загрузка...</div>;

  return (
    <div className={styles.container}>
      <section>
        <h2 className='heading'>Активные</h2>
        <div className={styles.grid}>
          {users.map(user => (
            <UserCard key={user.id} user={user} isArchived={false} />
          ))}
        </div>
      </section>
      

      <section>
        <h2 className='heading'>Архив</h2>
        <div className={styles.grid}>
          {archivedUsers.map(user => (
            <UserCard key={user.id} user={user} isArchived={true} />
          ))}
        </div>
      </section>
    </div>
  );
}