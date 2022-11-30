import useTranslation from 'next-translate/useTranslation';

import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { strapi } from 'redux/DataFetcher';

import Card from 'components/card/card';
import Input from 'components/input/input';
import Button from 'components/button/button';
import Avatar from 'components/avatar/avatar';
import css from './settings.module.scss';

/**
 * TODO
 * - edit params upon edition (+saving) from the page.
 */

const SettingsPage = ({ user }) => {
  const { t } = useTranslation('settings');
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await strapi.logout();
      router.push('/login');
    } catch(e) {
      toast.error('An error occured!');
    }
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
              <h2>{t('number')}</h2>
              <Input 
                id="number" 
                className={css.input} 
                value={user?.userInformation.phone} 
              />
              <h2>{t('common:email')}</h2>
              <Input 
                id="mail" 
                className={css.input} 
                value={user?.email}
              />
              <h2>{t('birthday')}</h2>
              <Input 
                id="date" 
                type="date"
                className={`${css.input} ${css.date}`} 
                value={user?.userInformation.birthDate} 
              />
              <h2>{t('location')}</h2>
              <Input 
                id="location" 
                className={css.input} 
                value={user?.userInformation.city}
              />
            </div>
            <Button 
              primary 
              className={css.button} 
            >
              {t('register')}
            </Button>
          </div>
        </Card>

        <Card        
          shadow="none"
          background="white"
          className={css.editPassword}
        >
          <div className={css.content}>
            <h2>
              {t('edit')}
              {t('common:spacing')}
              {t('common:password')}
            </h2>
            <div className={css.setting}>
              <h2>
                {t('old')}
                {t('common:spacing')}
                {t('common:password')}
              </h2>
              <Input 
                id="oldPassword" 
                className={css.input} 
                type="password"/>
              <h2>
                {t('new')}
                {t('common:spacing')}
                {t('common:password')}
              </h2>
              <Input 
                id="newPassword" 
                className={css.input} 
                type="password"
              />
              <h2>
                {t('confirm')}
                {t('common:spacing')}
                {t('new')}
                {t('common:spacing')}
                {t('common:password')}
              </h2>
              <Input 
                id="confirmPassword" 
                className={css.input} 
                type="password"
              />
            </div>
            <Button 
                secondary 
                className={css.logoutBtn}
                onClick={handleLogout}
            >
              {t('logout')}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
