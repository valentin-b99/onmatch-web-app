import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import css from './topbarSettings.module.scss';

import Button from 'components/button/button';

/**
 * TopbarSettings page's component.
 *
 * @param {string} title - Define the title show of the currently open offersCard
 * @param {string} logo - Define the icon show of the currently open offersCard
*/

const TopbarSettings = ({
  logo,
}) => {
  const { t } = useTranslation('common');
  const router = useRouter();

  return (
    <div className={css.wrapper}>
      <div className={css.content}>
        {logo && <img src={logo} alt="logo"/>}
        <div className={css.title}>
          <h3>{t('settings')}</h3>
        </div>
      </div>
      <Button background="blue" onClick={() => router.push('/newOffer')}>
        {t('newOfferButton')}
      </Button>
    </div>
  );
};

export default TopbarSettings;
