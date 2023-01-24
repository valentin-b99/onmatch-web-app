import Link from 'next/link';
import { getFileUrl } from 'utils/getFiles';
import Navbar from './components/Nabvar';
import css from './Sidebar.module.scss';

/**
 * UserContent component. This component is custom userContent.
 *
 * @param {object} user - Define user's information
 * @param {string} user.firstName - Define user's first name
 * @param {string} user.profilePicture - Define link of user's profil picture
 * @param {string} user.profileType - Define link of user's profil type (jobSeeker | recruiter)
 * @param {int} user.messagesCount - Define the the user's number of messages in waiting
*/
const UserContent = ({ user }) => (
  <div className={css.profile}>
    <Link href="/profile">
      <a>
        <img src={getFileUrl(user?.avatar,'avatar')} alt="user" />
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

/**
 * Sidebar component. This component is custom sidebar.
 *
 * @param {Object} user - Define user's information
 * @param {string} user.firstName - Define user's first name
 * @param {string} user.profilePicture - Define link of user's profil picture
 * @param {string} user.type - Define link of user's profil type (jobSeeker | recruiter)
 * @param {int} user.messagesCount - Define the the user's number of messages in waiting
 * @param {string} backToPrevious - Define link to previous page
 * @param {Object} children - Define the component to render in the sideBar
*/
const Sidebar = ({ user, backToPrevious, children }) => (
  <div className={css.wrapper}>
    <div className={`${css.top} ${!backToPrevious && user.type === 'recruiter' ? css.recruiter : null}`}>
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
      ) : user.type === 'recruiter' ? (
        <>
          <UserContent user={user.userInformation} />
          <div className={css.iconLinks}>
            <Link href="/settings">
              <a>
                <i className="omi-settings" />
              </a>
            </Link>
            <Link href="/newOffer">
              <a>
                <i className="omi-add-rounded-border" />
              </a>
            </Link>
          </div>
        </>
      ) : (
        <UserContent user={user.userInformation} />
      )}
    </div>
    <Navbar type={user.type} messagesCount={user.messagesCount} />
    <div className={css.sidebarContent}>
      {children}
    </div>
  </div>
);

export default Sidebar;
