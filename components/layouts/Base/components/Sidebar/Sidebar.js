import Link from 'next/link';
import Navbar from './components/Nabvar';

import css from './Sidebar.module.scss';

const UserContent = ({ user }) => (
  <div className={css.profile}>
    <img src={user.profilePicture} alt="user" />
    <h3>
      Bonjour&nbsp;
      {user.firstName}
    </h3>
  </div>
);

const Sidebar = ({ user, children }) => (
  <div className={css.wrapper}>
    <div className={`${css.top} ${user.profileType === 'recruiter' ? css.recruiter : null}`}>
      {user.profileType === 'recruiter' ? (
        <>
          <UserContent user={user} />
          <div className={css.iconLinks}>
            <Link href="/settings">
              <a>
                <i className="omi-settings" />
              </a>
            </Link>
          </div>
        </>
      ) : (
        <UserContent user={user} />
      )}
    </div>
    <Navbar type={user.profileType} messagesCount={user.messagesCount} />
    <div className={css.sidebarContent}>
      {children}
    </div>
  </div>
);

export default Sidebar;
