import Head from '../Head/Head';
import Footer from './components/Footer/Footer';
import Sidebar from './components/Sidebar/Sidebar';
import Topbar from './components/Topbar/Topbar';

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
}) => (
  <>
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

    <div className="content-wrapper">
      <Sidebar user={MOCKED_USER} backToPrevious={backToPrevious}>
        {sidebarContent}
      </Sidebar>
      <Topbar>
        {topbarContent}
      </Topbar>
      <div className="page-container">
        <div className="page-content">
          {children}
        </div>
        <Footer />
      </div>
    </div>
  </>
);

export default LayoutBase;
