import OnMatchSubcriptionCard from 'components/onMatchSubcriptionCard/onMatchSubcriptionCard';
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
      <div className={css.TextColor}> Numéro </div>
      <div className={css.TextColor}> Mail </div>
      <div className={css.TextColor}> Mot de passe </div>
      <div className={css.TextColor}> Modifier le mot de passe </div>
    </Card>

    <Card
      shadow="lighter"
      padding="15-20"
    >
      <div className={css.TextAlignement}> Location </div>
    </Card>
  </div>
);
  
export default SidebarProfile;