import DocAvatar from 'components/avatar/avatar';

const Avatar = () => (
  <div>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative"/>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="small"/>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large"/>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Connected"/>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Absent"/>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Busy"/>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" status="Disconnected"/>
    <DocAvatar src="/imgs/avatar/avatar-test.png" name="alternative" size="large" handleEdit="TODO"/>
  </div>
);

export default Avatar;