import Card from 'components/card/card';
import css from './onMatchSubscriptionCard.module.scss';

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

const FORMULE_DESCRIPTION_MAPPING = {
  standard: '1 semaine d’accés à notre CVTchèque !',
  blue: '1 mois de CVThèque + annonces boostées !',
  diamant: '6 mois de CVThèque  + annonces boostées !',
};

/**
 * OnMatchSubscriptionCard component. This component is the card leading to subscription process.
 *
 * @param {string} border - Define the formule of the subscription (standard/blue/diamant)
 * @param {string} padding - Define the padding of the card (0 or 9-12 or 12-14 or 15-20 or 28-20 or 28-28)
 * @param {string} shadow - Define the shadow of the card (lighter or light or strong)
 * 
*/
const OnMatchSubscriptionCard = ({ formule }) => (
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
        {FORMULE_DESCRIPTION_MAPPING[formule]}
      </div>
    </div>
  </Card>
);

export default OnMatchSubscriptionCard;
