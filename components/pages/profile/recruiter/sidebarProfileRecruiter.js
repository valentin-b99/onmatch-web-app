import OnMatchSubscriptionCard from 'components/onMatchSubscriptionCard/onMatchSubscriptionCard';
import Card from 'components/card/card';

import css from './sidebarProfileRecruiter.module.scss';

import { strapi } from 'redux/DataFetcher';

const SidebarProfileRecruiter = () => {
  const currentUser = strapi?.user;

  return (
    <div>
      <div className={css.marginBottom}>
        <OnMatchSubscriptionCard formule="standard" />
      </div>
      <div className={css.marginBottom}>
        <OnMatchSubscriptionCard formule="blue" />
      </div>
      <div className={css.marginBottom}>
        <OnMatchSubscriptionCard formule="diamant" />
      </div>

      <h2 className={css.accountParam}>
        Paramètres du compte
      </h2>

      <Card
        shadow="lighter"
        padding="15-20"
      >
        <div className={css.accountParamLine}>
          <div>Numéro</div>
          <div>{currentUser?.userInformation.phone}</div>
        </div>
        <div className={css.accountParamLine}>
          <div>Mail</div>
          <div>{currentUser?.email}</div>
        </div>
        <div className={css.accountParamLine}>
          <div>Mot de passe</div>
          <a href="#">Modifier</a>
        </div>
        <div className={css.accountParamLine}>
          <div>Location</div>
          <div>{currentUser?.userInformation.city}</div>
        </div>
      </Card>
    </div>
  );
};

export default SidebarProfileRecruiter;
