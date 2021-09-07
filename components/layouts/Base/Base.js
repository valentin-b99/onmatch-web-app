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

const LayoutBase = ({ sidebarContent, topbarContent, children, backToPrevious = null }) => (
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
);

export default LayoutBase;
