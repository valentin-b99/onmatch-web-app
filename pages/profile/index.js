import { useState, useEffect } from 'react';

import LayoutBase from 'components/layouts/Base/Base';
import ProfilePageRecruiter from 'components/pages/profile/recruiter/profilePageRecruiter';
import SidebarProfileRecruiter from 'components/pages/profile/recruiter/sidebarProfileRecruiter';
import TopbarProfileRecruiter from 'components/pages/profile/recruiter/topbarProfileRecruiter';
import { strapi } from 'redux/DataFetcher';

const Profile = () => {
  const [profileCard, setProfileCard] = useState([]);
  useEffect(async () => {
    const profileCards = await strapi.find('users/informations/me');
    setProfileCard(profileCards);
    
  },console.log('TRETRETERTER'), []);
  return (
    <LayoutBase
      sidebarContent={<SidebarProfileRecruiter />}
      topbarContent={<TopbarProfileRecruiter />}
      title="Profil"
      backToPrevious="/"
    >
      {profileCard&&<ProfilePageRecruiter profileCards={profileCard}/>}
    </LayoutBase>
  );
};

export default Profile;
