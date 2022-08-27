/* eslint-disable no-console */
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { strapi } from 'redux/DataFetcher';

import css from './login.module.scss';

import Card from 'components/card/card';
import Input from 'components/input/input';
import Checkbox from 'components/checkbox/checkbox';
import Button from 'components/button/button';
// eslint-disable-next-line no-unused-vars
import i18n from 'translation/i18n';

const Login = () => {
  const { t } = useTranslation('login');
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const submitForm = async event => {
    event.preventDefault();

    try {
      const { user } = await strapi.login({ identifier: email, password });
      if (user) {
        strapi.setUser(user);
        router.push('/', '/');
      } else {
        toast.error('Oops ! Les identifiants ne correspondent pas...');
      }
    } catch (e) {
      toast.error('Oops ! Une erreur est survenue...');
    }
  };

  return (
    <div className={css.container}>
      <a href="https://onmatch.fr" className={`${css.btn} ${css.closeBtn}`}>
        <i className="omi-times" />
      </a>

      <div className={css.modalContainerWrapper}>
        <div className={css.modalContainer}>
          <div className={css.header}>
            <img src="/imgs/logo/small-transparent.png" alt="onmatch-small-logo" />
          </div>
          <Card padding="28-28" background="greyLight" className={css.modalWrapper}>
            <h1 className={css.modalTitle}>
              {t('connect', { ns: 'common' })}
            </h1>
            <div className={css.modalContent}>
              <form onSubmit={submitForm}>
                <Input
                  id="email"
                  type="email"
                  label="Email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className={css.input}
                />
                <Input
                  id="password"
                  type="password"
                  label={t('password', { ns: 'common' })}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className={css.input}
                />
                <div className={css.oneLineDisplayingOther}>
                  <Checkbox
                    name="rememberMe"
                    label={t('keepConnected')}
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                  />
                  <Link href="/forget-password">
                    <a>
                      {t('forgottenPassword')}
                    </a>
                  </Link>
                </div>
                <div className={css.btnConnextion}>
                  <Button size="large" primary onClick={submitForm}>
                    {t('connect')}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
          <Link href="/register">
            <a className={css.modalFooterWrapper}>
              <Card padding="15-20" background="greyLight" className={css.modalFooter}>
                {t('createAccount')}
                <div className={css.arrow}>
                  <i className="omi-arrow-right" />
                </div>
              </Card>
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
