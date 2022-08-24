import css from './topbarContent.module.scss';

import Button from 'components/button/button';

/**
 * TopbarContent page's component.
 *
 * @param {string} title - Define the title show of the currently open offersCard
 * @param {string} logo - Define the icon show of the currently open offersCard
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