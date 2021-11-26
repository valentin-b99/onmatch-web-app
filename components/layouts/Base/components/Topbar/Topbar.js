import css from './Topbar.module.scss';

const Topbar = ({ children }) => (
  <div className={css.wrapper}>
    {children}
  </div>
);

export default Topbar;
