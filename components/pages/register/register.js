/* eslint-disable no-console */
import useTranslation from 'next-translate/useTranslation';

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

const Register = () => {
  const { t } = useTranslation('register');
  const router = useRouter();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isRecruiter, setIsRecruiter] = useState(true);

  const submitForm = async event => {
    event.preventDefault();

    try {
      const { user } = await strapi.register({ email, password, type: isRecruiter ? 'recruiter' : 'job_seeker' });

      if (user) {
        strapi.setUser(user);
        router.push({ pathname: '/confirmEmail', query: { email } });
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
                  label={t('common:lastName')}
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  className={css.input}
                />
                <Input
                  id="firstName"
                  type="text"
                  label={t('common:firstName')}
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  className={css.input}
                />
                <Input
                  id="email"
                  type="email"
                  label={t('common:email')}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className={css.input}
                />
                <Input
                  id="password"
                  type="password"
                  label={t('common:password')}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className={css.input}
                />
                <Input
                  id="passwordConfirm"
                  type="password"
                  label={t('common:passwordConfirm')}
                  value={passwordConfirm}
                  onChange={e => setPasswordConfirm(e.target.value)}
                  className={css.input}
                />
                <Checkbox
                  name="isJobSeeker"
                  label={t('isJobSeeker')}
                  checked={!isRecruiter}
                  onChange={() => setIsRecruiter(!isRecruiter)}
                  className={css.terms}
                />
                <Checkbox
                  name="acceptTerms"
                  label={t('TermsAndConditions')}
                  checked={acceptTerms}
                  onChange={() => setAcceptTerms(!acceptTerms)}
                  className={css.terms}
                />
                <div className={css.btnConnextion}>
                  <Button 
                    primary
                    size="large" 
                    onClick={submitForm} 
                    disabled={!(firstName && lastName && acceptTerms)}
                  >
                    {t('common:continue')}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
          <Link href="/login">
            <a className={css.modalFooter}>
              {t('alreadyHaveAnAccount')}
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
