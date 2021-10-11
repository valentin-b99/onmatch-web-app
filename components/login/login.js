import { useState } from 'react';
import css from './login.module.scss'

function Login(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function submitForm(event) {
        event.preventDefault();
    }

    return (
        <div className={css.backgroundColor}>
            <img className={css.logoPrimary} src="/imgs/logo/LogoOnMatchLoginPage.png" />
            <button className={css.actionicon} onClick={() => console.log("TODO: rediriger vers Onmatch.fr")}>
                <img src={"/imgs/login/Action-icon.png"} />
            </button>
            <div className={css.loginRegrouped}>
                <div className={css.logo2}>
                    <img src="/imgs/logo/LogoLogin2.png" />
                </div>
                <form onSubmit={submitForm}>
                    <div className={css.cardLogin}>
                        <div className={css.cardContent}>
                            <div className={css.loginWithOther}>
                                SE CONNECTER AVEC
                                <img src={"/imgs/login/Linkedin.png"} className={css.imgFormat} />
                            </div>
                            <div className={css.loginWithEmail}>
                                <div className={css.oneLineDisplaying}>
                                    <div className={css.smallFormBorder} />
                                    &nbsp;OU AVEC MON EMAIL&nbsp;
                                    <div className={css.smallFormBorder} />
                                </div>
                                <input className={css.formContent} type="email" placeholder="Email" onChange={v => setEmail(v.target.value)} />
                                <div className={css.formBorder} />
                                <input className={css.formContent} type="password" placeholder="Mot de passe" onChange={v => setPassword(v.target.value)} />
                                <div className={css.formBorder} />
                                <div className={css.oneLineDisplayingOther}>
                                    <input type="checkbox" />
                                    Rester connecter&nbsp;&nbsp;
                                    <button className={css.formContent2} onClick={() => console.log("TODO: Mot de passe oublié")}>Mot de passe oublié ?</button>
                                </div>
                                <div className={css.btnConnextion}>
                                    <input className={css.btnLogin} type="submit" value="Se connecter" />
                                </div>
                            </div>
                            <div>{props.isError ? "error" : ""}</div>
                            <div>
                            </div>
                        </div>
                        <br />
                    </div>
                </form>
                <div className={css.cardRegister}>
                    Créer un compte OnMatch.
                    <div className={css.divRegister}>
                        <button className={css.btnRegister} onClick={() => console.log("TODO: S'inscrire")}>
                            <img src={"/imgs/login/btnRegister.png"} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}


export default Login