/* eslint-disable no-console */
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { strapi } from 'redux/DataFetcher';

import css from './register.module.scss';

import Card from 'components/card/card';
import Input from 'components/input/input';
import Checkbox from 'components/checkbox/checkbox';
import Button from 'components/button/button';
// eslint-disable-next-line no-unused-vars
import i18n from 'translation/i18n';

const Register = () => {
  const { t } = useTranslation('register');
  const router = useRouter();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const submitForm = async event => {
    event.preventDefault();

    try {
      const { user } = await strapi.register({ email, password });
      if (user) {
        strapi.setUser(user);
        router.push('/', '/');
      } else {
        toast.error('Oops ! Le compte n\'a pas pu être créé...');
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
            <div className={css.stepperContainer}>
              <div className={css.stepper}>
                <div className={`${css.step} ${css.active}`}>1</div>
                <div className={css.step}>2</div>
                <div className={css.step}>3</div>
                <div className={css.step}>4</div>
              </div>
            </div>
          </div>
          <Card padding="28-28" background="greyLight" className={css.modalWrapper}>
            <h1 className={css.modalTitle}>
              {t('createAccount')}
            </h1>
            <div className={css.modalContent}>
              <form onSubmit={submitForm}>
                <Input
                  id="lastName"
                  type="text"
                  label={t('lastName', { ns: 'common' })}
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  className={css.input}
                />
                <Input
                  id="firstName"
                  type="text"
                  label={t('firstName', { ns: 'common' })}
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  className={css.input}
                />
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
                <Input
                  id="passwordConfirm"
                  type="password"
                  label={t('password', { ns: 'common' })}
                  value={passwordConfirm}
                  onChange={e => setPasswordConfirm(e.target.value)}
                  className={css.input}
                />
                <Checkbox
                  name="acceptTerms"
                  // eslint-disable-next-line max-len
                  label={t('agreedTerms')}
                  checked={acceptTerms}
                  onChange={() => setAcceptTerms(!acceptTerms)}
                  className={css.terms}
                />
                <div className={css.btnConnextion}>
                  <Button size="large" primary onClick={submitForm}>
                    {t('continue', { ns: 'common' })}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
          <Link href="/login">
            <a className={css.modalFooter}>
              J&apos;ai déjà un compte
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
