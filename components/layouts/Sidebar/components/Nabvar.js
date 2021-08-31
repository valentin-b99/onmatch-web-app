import css from './Navbar.module.scss';

const Navbar = () => (
  <div className={css.wrapper}>
    <i className="omi-home" />
    <i className="omi-file" />
    <i className="omi-bubble" />
    <i className="omi-settings" />
  </div>
);

export default Navbar;
