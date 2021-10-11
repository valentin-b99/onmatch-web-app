/* eslint-disable no-console */
import { useRouter } from 'next/router';
import { useState } from 'react';
import css from './register.module.scss';

const Register = ({ Strapi }) => {
  const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordCheck, setPasswordCheck] = useState('');

    const submitForm = async event => {
      event.preventDefault();

      if (password !== passwordCheck) {
        console.error('pas même mdp');
        return;
      }

      const { user } = await Strapi.register({ email, password });
      if (user) {
        Strapi.setUser(user);
        router.push('/', '/');
      } else {
        console.error('ca marche pas');
      }
    };

    return (
        <div className={css.backgroundColor}>
          <form onSubmit={submitForm}>
            <div className={css.cardRegister}>
              <div className={css.stepper}>
                <button type="button" className={css.stepperButton} onClick={() => console.log('TODO: Goto step 1')}>
                  <img src="/imgs/register/Step_1.png" alt=""/>
                </button>
                <img src="/imgs/register/Rectangle.png" alt=""/>
                <button type="button" className={css.stepperButton} onClick={() => console.log('TODO: Goto step 2')}>
                  <img src="/imgs/register/Step_2.png" alt=""/>
                </button>
                <img src="/imgs/register/Rectangle.png" alt=""/>
                <button type="button" className={css.stepperButton} onClick={() => console.log('TODO: Goto step 3')}>
                  <img src="/imgs/register/Step_3.png" alt=""/>
                </button>
                <img src="/imgs/register/Rectangle.png" alt=""/>
                <button type="button" className={css.stepperButton} onClick={() => console.log('TODO: Goto step 4')}>
                  <img src="/imgs/register/Step_4.png" alt=""/>
                </button>
              </div>
              <div className={css.cardContent}>
                <div className={css.registerTitle}>
                  Créer un compte OnMatch.
                </div>
                <div className={css.registerForm}>
                  <input 
                    className={css.formContent} 
                    type="lastName" 
                    placeholder="Nom" 
                    onChange={v => setEmail(v.target.value)} 
                  />
                  <div className={css.formBorder} />
                  <input 
                    className={css.formContent} 
                    type="firstName" 
                    placeholder="Prénom" 
                    onChange={v => setEmail(v.target.value)} 
                    />
                  <div className={css.formBorder} />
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
                  <div className={css.oneLineDisplaying}>
                    Utilisez au moins 8 caractères avec des lettres, des chiffres et des symboles
                  </div>
                  <input 
                    className={css.formContent} 
                    type="passwordCheck" 
                    placeholder="Confirmer Mot de passe" 
                    onChange={v => setPasswordCheck(v.target.value)} 
                  />
                  <div className={css.formBorder} />
                  <div className={css.termsFrame}>
                    <input type="checkbox" />
                    <div className={css.termsText}>
                      J’accepte les conditions d’utilisation ainsi que notre politique de confidentialité.
                    </div>
                  </div>
                  <div className={css.btnConnexion}>
                    <input className={css.registerButton} type="submit" value="Continuer" />
                  </div>
                </div>
                <div className={css.redirectFrame}>
                  <button type="button" className={css.redirectText} onClick={() => console.log('redirect. login')}>
                    J’ai déjà un compte
                  </button>
                </div>
              </div>
              <br />
            </div>
          </form>
        </div>
    );
};


export default Register;
