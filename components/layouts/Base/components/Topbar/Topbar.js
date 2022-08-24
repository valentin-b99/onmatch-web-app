import css from './Topbar.module.scss';


/**
 * Topbar component. This component is custom topbar.
 * 
 * @param {object} children - Define the component to render in the topbar
*/
const Topbar = ({ children }) => (
  <div className={css.wrapper}>
    {children}
  </div>
);

export default Topbar;
