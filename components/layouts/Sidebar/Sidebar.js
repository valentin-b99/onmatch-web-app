import Navbar from './components/Nabvar';

import css from './Sidebar.module.scss';

const Sidebar = ({ user, children }) => (
  <div className={css.wrapper}>
    <div className={css.top}>
      <img src={user.profilePicture} alt="user" />
      <h3>
        Bonjour&nbsp;
        {user.firstName}
      </h3>
    </div>
    <Navbar type={user.profileType} messagesCount={user.messagesCount} />
    <div className={css.sidebarContent}>
      {children}
    </div>
  </div>
);

export default Sidebar;
