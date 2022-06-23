import css from './topbarContent.module.scss';

/**
 * Candidature page's component.
 *
 * @param {Object[]} offers - Define the list of offersCard avaible in the sidebar content
*/

const TopbarContent = ({
  title,
  logo,
}) => (
  <div className={css.content}>
    <img src={logo} alt="logo" />
    <div className={css.title}>
      <h3>{title}</h3>
    </div>
  </div>
);

export default TopbarContent;