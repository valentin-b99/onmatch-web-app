import { useState, useEffect } from 'react';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';

import { strapi } from 'redux/DataFetcher';
import {
  setData as setUserData,
  resetToken as resetUserToken,
  setToken as setUserToken,
} from 'redux/user/actions';

import Button from 'components/button/button';
import Input from 'components/input/input';
import Card from 'components/card/card';

import css from './confirmEmail.module.scss';

const ConfirmEmail = () => {
  const { t } = useTranslation('confirmEmail');

  const [confirmationToken, setConfirmationToken] = useState('');
  const [email, setEmail] = useState('');
  const router = useRouter();

  useEffect(() => {
    if(router.query) {
      setEmail(router.query.email);
    }
  }, []);

  const handleEmailNotReceived = () => {
    strapi.sendEmailConfirmation({ email });
  };

  const submitCode = async event => {
    event.preventDefault();

    try {
      await resetUserToken();
      const { user, jwt } = await strapi.request('post', '/auth/email-confirmation', {
        data: { email, confirmationToken },
      });
      await setUserToken(jwt);
      await setUserData(user);
      router.push('/login', '/login');
    } catch (e) {
      toast.error('Oops ! Invalid token...');
    }
  };

  return (
    <div className={css.container}>
      <a href="https://onmatch.fr" className={`${css.btn} ${css.closeBtn}`}>
        <i className="omi-times" />
      </a>

      <div className={css.modalContainerWrapper}>
        <div className={css.modalContainer}>
          <Card padding="28-28" background="greyLight" className={css.modalWrapper}>
            <h1 className={css.modalTitle}>
              {t('explanationsBegin')}
              {email}
              {t('explanationsEnd')}
            </h1>
            <div className={css.modalContent}>
              <form onSubmit={submitCode}>
                <Input
                  id="codeInput"
                  type="number"
                  label={t('confirmationToken')}
                  value={confirmationToken}
                  onChange={e => setConfirmationToken(e.target.value)}
                  className={css.input}
                />
                <div className={css.btnConnextion}>
                  <Button size="large" primary onClick={submitCode}>
                    {t('common:continue')}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
          <a className={css.modalFooter} onClick={handleEmailNotReceived} aria-hidden="true">
            {t('emailNotReceived')}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ConfirmEmail;
