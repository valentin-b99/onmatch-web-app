import OnMatchSubscriptionCard from 'components/onMatchSubscriptionCard/onMatchSubscriptionCard';
import Card from 'components/card/card';

import css from './sidebarProfileRecruiter.module.scss';

const SidebarProfileRecruiter = () => (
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
        <div>01 02 03 04 05</div>
      </div>
      <div className={css.accountParamLine}>
        <div>Mail</div>
        <div>emilie.rose@thales.com</div>
      </div>
      <div className={css.accountParamLine}>
        <div>Mot de passe</div>
        <a href="#">Modifier</a>
      </div>
      <div className={css.accountParamLine}>
        <div>Location</div>
        <div>Aubagne</div>
      </div>
    </Card>
  </div>
);

export default SidebarProfileRecruiter;
