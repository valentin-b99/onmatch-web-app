import { ToastContainer } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';

import Head from '../Head/Head';
import Footer from './components/Footer/Footer';
import Sidebar from './components/Sidebar/Sidebar';
import Topbar from './components/Topbar/Topbar';
import { strapi } from 'redux/DataFetcher';

// TEMPORARY CONST
const MOCKED_USER = {
  firstName: 'Julien',
  profilePicture: 'https://i.imgur.com/hjz36bu.png',
  profileType: 'recruiter', // jobSeeker | recruiter
  messagesCount: 2,
};
const LayoutBase = ({
  sidebarContent,
  topbarContent,
  children,
  backToPrevious = null,
  title,
  description,
  url,
  twitter = {},
  openGraph = {},
  noIndexAndFollow,
  additionalMetaTags = [],
  additionalLinkTags = [],
  onlyNecessary,
}) => {
  const currentUser = strapi?.user;
 return ( <>
    <Head
      title={title}
      description={description}
      url={url}
      twitter={twitter}
      openGraph={openGraph}
      noIndexAndFollow={noIndexAndFollow}
      additionalMetaTags={additionalMetaTags}
      additionalLinkTags={additionalLinkTags}
    />

    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover={false}
    />

    {!onlyNecessary ? (
      <div className="contentWrapper">
        { currentUser &&<Sidebar user={currentUser} backToPrevious={backToPrevious}>
          {sidebarContent}
        </Sidebar>}
        <Topbar>
          {topbarContent}
        </Topbar>
        <div className="pageContainer">
          <div className="pageContent">
            {children}
          </div>
          <Footer />
        </div>
      </div>
    ) : children}
  </>)
};

export default LayoutBase;
