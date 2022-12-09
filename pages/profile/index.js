import LayoutBase from 'components/layouts/Base/Base';
import ProfilePageRecruiter from 'components/pages/profile/recruiter/profilePageRecruiter';
import SidebarProfileRecruiter from 'components/pages/profile/recruiter/sidebarProfileRecruiter';
import TopbarProfileRecruiter from 'components/pages/profile/recruiter/topbarProfileRecruiter';

const Profile = () => (
  <LayoutBase
    sidebarContent={<SidebarProfileRecruiter />}
    topbarContent={<TopbarProfileRecruiter />}
    title="Profil"
    backToPrevious="/"
  >
    <ProfilePageRecruiter />
  </LayoutBase>
);

export default Profile;
