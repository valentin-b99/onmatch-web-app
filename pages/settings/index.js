import SidebarSettingsPage from 'components/pages/settings/sidebarSettings';
import TopbarSettingsPage from 'components/pages/settings/topbarSettings';
import SettingsPage from 'components/pages/settings/settings';
import LayoutBase from 'components/layouts/Base/Base';

import { strapi } from 'redux/DataFetcher';
import { useState, useEffect } from 'react';

const Settings = () => {
  const [user, setUser] = useState(null);
  const [offers, setOffers] = useState(null);
  

  useEffect(async () => {
    const offers = await strapi.find('recruiters/job-offers');
    
    setOffers(offers);
  }, []);

  useEffect(async () => {
    const userInfos = await strapi.find('users/me');
    console.log(userInfos)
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
}
export default Settings;
