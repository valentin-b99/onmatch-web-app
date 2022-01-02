import Link from 'next/link';
import Navbar from './components/Nabvar';

import css from './Sidebar.module.scss';

const UserContent = ({ user }) => (
  <div className={css.profile}>
    <Link href="/profile">
      <a>
        <img src={user.profilePicture} alt="user" />
      </a>
    </Link>
    <h3>
      <Link href="/profile">
        <a>
          Bonjour&nbsp;
          {user.firstName}
        </a>
      </Link>
    </h3>
  </div>
);

const Sidebar = ({ user, backToPrevious, children }) => (
  <div className={css.wrapper}>
    <div className={`${css.top} ${!backToPrevious && user.profileType === 'recruiter' ? css.recruiter : null}`}>
      {backToPrevious ? (
        <div className={css.backToPrevious}>
          <Link href={backToPrevious}>
            <a>
              <i className="omi-large-left-arrow" />
            </a>
          </Link>
          <h3>
            <Link href={backToPrevious}>
              <a>
                Retour
              </a>
            </Link>
          </h3>
        </div>
      ) : user.profileType === 'recruiter' ? (
        <>
          <UserContent user={user} />
          <div className={css.iconLinks}>
            <Link href="/settings">
              <a>
                <i className="omi-settings" />
              </a>
            </Link>
            <Link href="#">
              <a>
                <i className="omi-add-rounded-border" />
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
