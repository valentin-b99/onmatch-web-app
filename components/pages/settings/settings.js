import useTranslation from 'next-translate/useTranslation';

import Card from 'components/card/card';
import Input from 'components/input/input';
import Button from 'components/button/button';
import Avatar from 'components/avatar/avatar';
import css from './settings.module.scss';

const SettingsPage = ({ user }) => {
  const { t } = useTranslation('settings');

  return (
    <div>
      <Card
        shadow="lighter"
        background="greyExtraLight"
        padding="28-28"
        className={css.headerCard}
      >
        <Avatar
          src="https://i.imgur.com/fttbGKi.png"
          name="Emilie Rose"
          size="large"
          handleEdit
        />
        <div className={css.userTitle}>
          <h1>Emilie Rose</h1>
          <h2>Recruteuse chez Thales</h2>
        </div>
      </Card>

      <div className={css.settingsCard}>
        <Card        
          shadow="lighter"
          background="white"
          className={css.profile}
        >
          <div className={css.content}>
            <h2>{t('common:profile')}</h2>
            <div className={css.setting}>
              <h2>{t('number')}</h2>
              <Input 
                id="1" 
                className={css.input} 
                value={user.number} 
              />
              <h2>{t('common:email')}</h2>
              <Input 
                id="2" 
                className={css.input} 
                value={user.email}
              />
              <h2>{t('common:password')}</h2>
              <Input 
                id="3" 
                className={css.input} 
                type="password" 
                value={user.password}
              />
              <h2>{t('birthday')}</h2>
              <Input 
                id="4" 
                type="date"
                className={css.input} 
                value={user.date} 
              />
              <h2>{t('location')}</h2>
              <Input 
                id="5" 
                className={css.input} 
                value={user.location}
              />
            </div>
            <Button 
              background="blue" 
              className={css.button} 
            >
              {t('register')}
            </Button>
          </div>
        </Card>

        <Card        
          shadow="lighter"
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
                id="1" 
                className={css.input} 
                type="password"/>
              <h2>
                {t('new')}
                {t('common:spacing')}
                {t('common:password')}
              </h2>
              <Input 
                id="2" 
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
                id="3" 
                className={css.input} 
                type="password"
              />
            </div>
            <Button 
              background="blue"
              className={css.button} 
            >
              {t('register')}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
