import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';

import { useUserStore } from '../../store/useUserStore';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';
import { Icon } from '../../shared/ui/Icon/Icon';
import Popup from '../../components/Popup/Popup';

import styles from './EditUser.module.scss';
import { CategoryItem } from '../../shared/ui/CategoryItem/CategoryItem';
import { useBreakpoint } from '../../hooks/useBreakpoint';


const schema = z.object({
  name: z.string().min(2, "Минимум 2 символа").max(64, "Максимум 64 символа"),
  username: z.string().min(2, "Минимум 2 символа").max(64, "Максимум 64 символа"),
  email: z.string().email("Некорректный формат почты"),
  city: z.string().min(2, "Минимум 2 символа").max(64, "Максимум 64 символа"),
  phone: z.string().regex(/^\d+$/, "Введите только цифры"),
  companyName: z.string().min(2, "Минимум 2 символа").max(64, "Максимум 64 символа"),
});

type FormData = z.infer<typeof schema>;


const formFields: { name: keyof FormData; label: string }[] = [
  { name: 'name', label: 'Имя' },
  { name: 'username', label: 'Никнейм' },
  { name: 'email', label: 'Почта' },
  { name: 'city', label: 'Город' },
  { name: 'phone', label: 'Телефон' },
  { name: 'companyName', label: 'Название компании' },
];

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [activeTab, setActiveTab] = useState('Данные профиля');
  const categories = ['Данные профиля', 'Рабочее пространство', 'Приватность', 'Безопасность'];
  const deviceVariant = useBreakpoint();
  
  const user = useUserStore(state => state.users.find(u => u.id === Number(id)));
  const updateUser = useUserStore(state => state.updateUser);


  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`;
  

  const { 
    register, 
    handleSubmit, 
    setValue, 
    watch, 
    formState: { errors } 
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    values: {
      name: user?.name || '',
      username: user?.username || '',
      email: user?.email || '',
      city: user?.address.city || '',
      phone: user?.phone.replace(/\D/g, '') || '',
      companyName: user?.company.name || '',
    }
  });

  const formValues = watch();

  const onSubmit = (data: FormData) => {
    if (user) {
      updateUser({
        ...user,
        ...data,
        address: { ...user.address, city: data.city },
        company: { ...user.company, name: data.companyName }
      });
      setShowPopup(true);
    }
  };

  if (!user) return <div className='loader'>Пользователь не найден</div>;

  return (
    <div className={styles.layout}>
      <div className={styles.content}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          <Icon name="back" variant={deviceVariant} /> Назад
        </button>

        <div className={styles.contentGrid}>
          
          <aside className={styles.sidebar}>
            <div className={styles.sidebarImage}>
              <img src={avatarUrl} alt="User" />
            </div>
            <nav className={styles.sideNav}>
              {categories.map((item) => (
                <CategoryItem
                  key={item}
                  label={item}
                  variant={deviceVariant}
                  isActive={activeTab === item}
                  onClick={() => setActiveTab(item)}
                />
              ))}
            </nav>
          </aside>

          <section className={styles.formCard}>
            <h2 className='heading'>Данные профиля</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
              <div className={styles.fieldsStack}>
                {formFields.map((field) => (
                  <Input
                    key={field.name}
                    label={field.label}
                    error={errors[field.name]?.message}
                    variant={deviceVariant}
                    value={formValues[field.name]}
                    onClear={() => setValue(field.name, '')}
                    {...register(field.name)}
                  />
                ))}
              </div>
              <div className={styles.buttonSave}>
                <Button type="submit" variant={deviceVariant}>
                  Сохранить
                </Button>
              </div>
              
            </form>
          </section>
        </div>
      </div>

      {showPopup && <Popup onClose={() => setShowPopup(false)} />}
    </div>
  );
}