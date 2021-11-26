import css from './Footer.module.scss';

const Footer = () => (
  <div className={css.wrapper}>
    <div>
      Made with 💖 by OnMatch Team!
    </div>
    <div>
      ©&nbsp;
      {(new Date()).getFullYear()}
      &nbsp;OnMatch
    </div>
  </div>
);

export default Footer;
