/* eslint-disable no-console */
import { useRouter } from 'next/router';
import { useState } from 'react';
import { strapi } from 'redux/DataFetcher';
import css from './login.module.scss';

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitForm = async event => {
    event.preventDefault();

    const { user } = await strapi.login({ identifier: email, password });
    if (user) {
      strapi.setUser(user);
      router.push('/', '/');
    } else {
      console.error('ca marche pas');
    }
  };

  const redirectOnMatch = () => {
    const url = 'https://onmatch.fr/';
    router.push(url);
  };

  const redirectForgetPassword = () => {
    const url = '/forgetPassword';
    router.push(url);
  };

  const redirectRegister = () => {
    const url = '/register';
    router.push(url);
  };

  return (
    <div className={css.backgroundColor}>
      <img className={css.logoPrimary} src="/imgs/logo/LogoOnMatchLoginPage.png" alt="" />
      <button type="button" className={css.actionicon} onClick={redirectOnMatch}>
        <img src="/imgs/login/Action-icon.png" alt="" />
      </button>
      <div className={css.loginRegrouped}>
        <div className={css.logo2}>
          <img src="/imgs/logo/LogoLogin2.png" alt="" />
        </div>
        <form onSubmit={submitForm}>
          <div className={css.cardLogin}>
            <div className={css.cardContent}>
              <div className={css.loginWithOther}>
                SE CONNECTER AVEC
                <img src="/imgs/login/Linkedin.png" alt="" className={css.imgFormat} />
              </div>
              <div className={css.loginWithEmail}>
                <div className={css.oneLineDisplaying}>
                  <div className={css.smallFormBorder} />
                  &nbsp;OU AVEC MON EMAIL&nbsp;
                  <div className={css.smallFormBorder} />
                </div>
                <input
                  className={css.formContent}
                  type="email"
                  placeholder="Email"
                  onChange={v => setEmail(v.target.value)}
                />
                <div className={css.formBorder} />
                <input
                  className={css.formContent}
                  type="password"
                  placeholder="Mot de passe"
                  onChange={v => setPassword(v.target.value)}
                />
                <div className={css.formBorder} />
                <div className={css.oneLineDisplayingOther}>
                  <input type="checkbox" />
                  Rester connecter&nbsp;&nbsp;
                  <button
                    type="button"
                    className={css.formContent2}
                    onClick={redirectForgetPassword}
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
                <div className={css.btnConnextion}>
                  <input className={css.btnLogin} type="submit" value="Se connecter" />
                </div>
              </div>
            </div>
            <br />
          </div>
        </form>
        <div className={css.cardRegister}>
          Créer un compte OnMatch.
          <div className={css.divRegister}>
            <button type="button" className={css.btnRegister} onClick={redirectRegister}>
              <img src="/imgs/login/btnRegister.png" alt="" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
