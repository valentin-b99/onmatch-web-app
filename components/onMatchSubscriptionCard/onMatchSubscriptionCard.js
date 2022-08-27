import { useTranslation } from 'react-i18next';

import Card from 'components/card/card';
import css from './onMatchSubscriptionCard.module.scss';
// eslint-disable-next-line no-unused-vars
import i18n from 'translation/i18n';

const FORMULE_BORDER_MAPPING = {
  standard: 'black',
  blue: 'blue',
  diamant: 'blueLight',
};

const FORMULE_NAME_MAPPING = {
  standard: 'Standard',
  blue: 'Blue',
  diamant: 'Diamond',
};

/**
 * OnMatchSubscriptionCard component. This component is the card leading to subscription process.
 *
 * @param {string} formule - Define the formule of the subscription (standard/blue/diamant)
*/
const OnMatchSubscriptionCard = ({ formule }) => {
  const { t } = useTranslation('subscription');

  return (
    <Card
      border={FORMULE_BORDER_MAPPING[formule]}
      shadow="lighter"
      padding="15-20"
    >
      <div className={css.title}>
        <span className={css.title}>
          OnMatch&nbsp;
          <span className={`${css.formule} text-${FORMULE_BORDER_MAPPING[formule]}`}>
            {FORMULE_NAME_MAPPING[formule]}
          </span>
        </span>
        <div className={css.body}>
          {t(formule)}
        </div>
      </div>
    </Card>
  );
};

export default OnMatchSubscriptionCard;
