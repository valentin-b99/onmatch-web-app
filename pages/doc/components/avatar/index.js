import LayoutAvatar from 'components/avatar/avatar';

const Avatar = () => (
  <div>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" alt="alternative"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" alt="alternative" size="125px"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" alt="alternative" size="125px" state="connected"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" alt="alternative" size="125px" state="absent"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" alt="alternative" size="125px" state="busy"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" alt="alternative" size="125px" state="offline"/>
    <LayoutAvatar src="/imgs/avatar/avatar-test.png" alt="alternative" size="125px" edit="on"/>
  </div>
);

export default Avatar;