import useTranslation from 'next-translate/useTranslation';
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
}) => {
  const { t } = useTranslation('applications');

  return (
    <div className={css.wrapper}>
      <div className={css.content}>
        {logo && <img src={logo} alt="logo"/>}
        <div className={css.title}>
          <h3>{title}</h3>
        </div>
      </div>
      <Button background="blue">
        {t('newOfferButton')}
      </Button>
    </div>
  );
};

export default TopbarContent;
