/* eslint-disable no-console */
import useTranslation from 'next-translate/useTranslation';

import css from './confirmEmail.module.scss';

import Card from 'components/card/card';
import Input from 'components/input/input';
import Button from 'components/button/button';

import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { strapi } from 'redux/DataFetcher';
import {
  set as setUser,
  setData as setUserData,
  updateData as updateUserData,
  resetToken as resetUserToken,
  setToken as setUserToken,
} from 'redux/user/actions';

const ConfirmEmail = () => {
  const { t } = useTranslation('confirmEmail');

  const [confirmationToken, setConfirmationToken] = useState('');
  const [email, setEmail] = useState('');
  const router = useRouter();

  useEffect(async () => {
    router.query && setEmail(router.query.email);
  }, []);

  const handleEmailNotReceived = () => {
    console.log(email); 
    strapi.sendEmailConfirmation({ email })
  };

  const submitCode = async event => {
    event.preventDefault();

    try {
      await resetUserToken();
      const { user, jwt } = await strapi.request('post', '/auth/email-confirmation', { data: { email, confirmationToken } });
      await setUserToken(jwt);
      await setUserData(user);
      router.push('/login', '/login');
      return { user, jwt };
    } catch (e) {
      e == "Invalid token" 
      ? toast.error('Oops ! Invalid token...')
      : console.log('confirmEmail - submitCode - error :', e)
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
          <Link href='' >
            <a className={css.modalFooter} onClick={handleEmailNotReceived}>
              {t('emailNotReceived')}
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConfirmEmail;
