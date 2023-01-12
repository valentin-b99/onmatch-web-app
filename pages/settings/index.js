import { useState, useEffect } from 'react';
import SidebarSettingsPage from 'components/pages/settings/sidebarSettings';
import TopbarSettingsPage from 'components/pages/settings/topbarSettings';
import SettingsPage from 'components/pages/settings/settings';
import LayoutBase from 'components/layouts/Base/Base';

import { strapi } from 'redux/DataFetcher';

const Settings = () => {
  const [user, setUser] = useState(null);
  const [offers, setOffers] = useState(null);
  

  useEffect(async () => {
    const jobOffers = await strapi.find('recruiters/job-offers');
    
    setOffers(jobOffers);
  }, []);

  useEffect(async () => {
    const userInfos = await strapi.find('users/me');
    setUser(userInfos);
  }, []);

  return (
    <LayoutBase
      sidebarContent={<SidebarSettingsPage offers={offers} />}
      topbarContent={<TopbarSettingsPage />}
      title="Settings"
      backToPrevious="/"
    >
      <SettingsPage user={user}/>
    </LayoutBase>
  );
};
export default Settings;
