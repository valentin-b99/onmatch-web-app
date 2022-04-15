import OnMatchSubcriptionCard from 'components/onMatchSubcriptionCard/onMatchSubcriptionCard';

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
  </div>
);
  
export default SidebarProfile;