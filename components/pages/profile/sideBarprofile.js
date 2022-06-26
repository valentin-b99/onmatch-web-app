import OnMatchSubcriptionCard from 'components/onMatchSubscriptionCard/onMatchSubscriptionCard';
import Card from 'components/card/card';
import css from './Sideprofile.module.scss';

const SidebarProfile = () => (
  <div>
    <div className={css.marginBottom}>
      <OnMatchSubcriptionCard formule="standard" />
    </div>
    <div className={css.marginBottom}>
      <OnMatchSubcriptionCard formule="blue" />
    </div>
    <div className={css.marginBottom}>
      <OnMatchSubcriptionCard formule="diamant" />
    </div>
    <Card
      shadow="lighter"
      padding="15-20"
    >
      <div className={css.textColor}> Numéro </div>
      <div className={css.textColor}> Mail </div>
      <div className={css.textColor}> Mot de passe </div>
      <div className={css.textColor}> Modifier le mot de passe </div>
    </Card>

    <Card
      shadow="lighter"
      padding="15-20"
    >
      <div className={css.textAlignement}> Location </div>
    </Card>
  </div>
);
  
export default SidebarProfile;