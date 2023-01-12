import { useState } from 'react';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import useTranslation from 'next-translate/useTranslation';
import { useDispatch } from 'react-redux';
import { strapi } from 'redux/DataFetcher';
import { updateData as updateUserData } from 'redux/user/actions';

import Card from 'components/card/card';
import Input from 'components/input/input';
import Button from 'components/button/button';
import Avatar from 'components/avatar/avatar';
import css from './settings.module.scss';

const SettingsPage = ({ user }) => {
  const { t } = useTranslation('settings');
  const dispatch = useDispatch();
  const router = useRouter();
  const [dateInputType, setDateInputType] = useState('text');

  const changeToDateInput = () => {
    setDateInputType('date');
  };

  const handleLogout = async () => {
    try {
      await strapi.logout();
      router.push('/login');
    } catch(e) {
      toast.error('An error occured!');
    }
  };

  const [userInformationToUpdate, setUserInformationToUpdate] = useState(user?.userInformation);

  const handleOnChange = key => e => {
    setUserInformationToUpdate({ ...userInformationToUpdate, [key]: e.target.value });
  };

  const registerEdit = async () => {
    await strapi.request(
      'patch',
      '/users/informations/me', 
      { data: userInformationToUpdate }
    );
    await dispatch(updateUserData({ userInformation: userInformationToUpdate }));
    router.reload();
  };

  return (
    <div>
      <Card
        shadow="none"
        background="none"
        padding="28-28"
        className={css.headerCard}
      >
        <Avatar
          src={user?.userInformation.avatar.url}
          name={user?.userInformation.firstName}
          size="large"
          handleEdit
        />
        <div className={css.userTitle}>
          <h1>
            {user?.userInformation.firstName}
            {t('common:spacing')}
            {user?.userInformation.lastName}
          </h1>
          <h2>            
            {user?.userInformation.title}
          </h2>
        </div>
      </Card>
      <div className={css.settingsCard}>
        <Card        
          shadow="none"
          background="white"
          className={css.profile}
        >
          <div className={css.content}>
            <h2>{t('common:profile')}</h2>
            <div className={css.setting}>
              <h2>{t('common:firstName')}</h2>
              <Input 
                id="firstName" 
                className={css.input} 
                placeholder={user?.userInformation.firstName}
                onChange={handleOnChange('firstName')}
              />
              <h2>{t('common:lastName')}</h2>
              <Input 
                id="lastName" 
                className={css.input} 
                placeholder={user?.userInformation.lastName}
                onChange={handleOnChange('lastName')}
              />
              <h2>{t('birthday')}</h2>
              <Input 
                id="birthday" 
                type={dateInputType}
                className={`${css.input} ${css.date}`} 
                placeholder={user?.userInformation.birthDate}
                onChange={handleOnChange('birthDate')}
                onFocus={changeToDateInput}
              />
              <h2>{t('city')}</h2>
              <Input 
                id="city" 
                className={css.input} 
                placeholder={user?.userInformation.city}
                onChange={handleOnChange('city')}
              />
              <h2>{t('country')}</h2>
              <Input 
                id="country" 
                className={css.input} 
                placeholder={user?.userInformation.country}
                onChange={handleOnChange('country')}
              />
              <h2>{t('number')}</h2>
              <Input 
                id="number" 
                type="text"
                className={css.input} 
                placeholder={user?.userInformation.phone}
                onChange={handleOnChange('phone')}
              />
              <h2>{t('title')}</h2>
              <Input 
                id="title" 
                className={css.input} 
                placeholder={user?.userInformation.title}
                onChange={handleOnChange('title')}
              />
            </div>
          </div>
        </Card>
        <Card        
          shadow="none"
          background="white"
          className={css.buttons}
        >
          <div className={css.content}>
            <div className={css.button}>
              <h2>
                {t('saveEdits')}
              </h2>
              <Button 
                primary 
                onClick={registerEdit}
              >
                {t('register')}
              </Button>
            </div>
            <div className={css.button}>
              <h2>
                {t('toLogout')}
              </h2>
              <Button 
                secondary 
                onClick={handleLogout}
              >
                {t('logout')}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
