import css from './subscriptionCard.module.scss';
import LayoutCard from '../card/card';

const SubscriptionCard = ({
  id,
  border,
  color,
}) => (
  <>  
  <LayoutCard id={id} border={border}/>
  <div className={css.title}>
      OnMatch
      <div className={css.titleLight} style={{ color : `${ color }` }}> 
        Standard
      </div>
  </div>
  <div className={css.subtitle}>
    1 semaine d’accés à notre CVTchèque !
  </div>
  </>
);

export default SubscriptionCard;