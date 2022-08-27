import { useTranslation } from 'react-i18next';
import css from './topbarContent.module.scss';

import Button from 'components/button/button';
// eslint-disable-next-line no-unused-vars
import i18n from 'translation/i18n';

/**
 * Candidature page's component.
 *
 * @param {Object[]} offers - Define the list of offersCard avaible in the sidebar content
*/

const TopbarContent = ({
  title,
  logo,
}) => {
  const { t } = useTranslation('topbar');

  return (
    <div className={css.wrapper}>
      <div className={css.content}>
        <img src={logo} alt="logo" />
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