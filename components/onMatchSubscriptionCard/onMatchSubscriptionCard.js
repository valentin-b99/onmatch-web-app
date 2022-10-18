import useTranslation from 'next-translate/useTranslation';
import { stringCapitalize } from 'utils/formatTools';

import Card from 'components/card/card';
import css from './onMatchSubscriptionCard.module.scss';

const FORMULE_BORDER_MAPPING = {
  standard: 'black',
  blue: 'blue',
  diamant: 'blueLight',
};

/**
 * OnMatchSubscriptionCard component. This component is the card leading to subscription process.
 *
 * @param {string} formule - Define border name and description's content and display of the component 
 * (standard/blue/diamant) 
 * 
*/
const OnMatchSubscriptionCard = ({ formule }) => {
  const { t } = useTranslation('subscription');

  return (
    <Card
      border={FORMULE_BORDER_MAPPING[formule]}
      shadow="extraLighter"
      padding="15-20"
    >
      <div className={css.title}>
        <span className={css.title}>
          {t('common:OnMatch')}
          &nbsp;
          <span className={`${css.formule} text-${FORMULE_BORDER_MAPPING[formule]}`}>
            {t(`name${stringCapitalize(formule)}`)}
          </span>
        </span>
        <div className={css.body}>
          {t(`body${stringCapitalize(formule)}`)}
        </div>
      </div>
    </Card>
  );
};

export default OnMatchSubscriptionCard;
