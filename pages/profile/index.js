import ProfilePage from 'components/pages/profile/profilePage';
import LayoutBase from 'components/layouts/Base/Base';
import SidebarProfile from 'components/pages/profile/sideBarprofile';

const Profile = () => (
  <LayoutBase
    sidebarContent={<SidebarProfile />}
    topbarContent={<h3>Profile</h3>}
    title="Profile"
  >
    <ProfilePage />
  </LayoutBase>
);

export default Profile;
