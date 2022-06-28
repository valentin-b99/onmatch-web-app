import css from './topbarContent.module.scss';

import Button from 'components/button/button';

/**
 * Candidature page's component.
 *
 * @param {Object[]} offers - Define the list of offersCard avaible in the sidebar content
*/

const TopbarContent = ({
  title,
  logo,
}) => (
  <div className={css.wrapper}>
    <div className={css.content}>
      <img src={logo} alt="logo" />
      <div className={css.title}>
        <h3>{title}</h3>
      </div>
    </div>
    <Button background="blue">
      Créer une nouvelle offre
    </Button>
  </div>
);

export default TopbarContent;