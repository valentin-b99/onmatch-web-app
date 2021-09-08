import LayoutBase from 'components/layouts/Base/Base';

const Profile = ({ previousPath }) => (
  <LayoutBase
    sidebarContent="Profile page sidebar content"
    topbarContent={<h3>Profile</h3>}
    backToPrevious={previousPath}
    title="Profile"
  >
    Profile page
  </LayoutBase>
);

export default Profile;
