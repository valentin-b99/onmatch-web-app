import { useState } from 'react';
import css from './register.module.scss'

function Register(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordCheck, setPasswordCheck] = useState("");

    function submitForm(event) {
        event.preventDefault();
    }

    return (
        <div className={css.backgroundColor}>
            <img className={css.logoPrimary} src="/imgs/logo/backgroundOnMatchRegisterPage copy.png" />
            <button className={css.actionicon} onClick={() => console.log("TODO: rediriger vers Onmatch.fr")}>
                <img src={"/imgs/register/Action-icon.png"}/>
            </button>
            <div className={css.logo2}>
                <img src="/imgs/logo/LogoOnMatch2.png" />
            </div>
            <form onSubmit={submitForm}>
                <div className={css.cardRegister}>
                    <div className={css.cardContent}>
                        <div className={css.registerTitle}>
                            INSCRIPTION
                        </div>
                        <div className={css.registerForm}>
                            <input className={css.formContent} type="email" placeholder="Email" onChange={v => setEmail(v.target.value)} />
                            <div className={css.formBorder} />
                            <input className={css.formContent} type="password" placeholder="Mot de passe" onChange={v => setPassword(v.target.value)} />
                            <div className={css.formBorder} />
                            <input className={css.formContent} type="passwordCheck" placeholder="Confirmer Mot de passe" onChange={v => setPasswordCheck(v.target.value)} />
                            <div className={css.formBorder} />
                            
                            <div className={css.btnConnexion}>
                                <input className={css.btnRegister} type="submit" value="S'inscrire" />
                            </div>
                            <div className={css.oneLineDisplaying}>
                              Déjà membre ?
                              <button className={css.formContent} onClick={() => console.log("TODO: Redirection page login")}>Connectez vous</button>
                            </div>
                        </div>
                        <div>{props.isError ? "error" : ""}</div>
                        <div>
                        </div>
                    </div>
                    <br />
                </div>
            </form>
        </div>
    );
}


export default Register