import LayoutAvatar from 'components/avatar/avatar';

const Avatar = () => (
  <div>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="small"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Connected"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Absent"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Busy"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Disconnected"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" handleEdit="TODO"/>
  </div>
);

export default Avatar;