import Footer from 'components/layouts/Footer/Footer';
import Sidebar from 'components/layouts/Sidebar/Sidebar';
import Topbar from 'components/layouts/Topbar/Topbar';

import '../styles/globals.scss';

// TEMPORARY CONST
const MOCKED_USER = {
  firstName: 'Julien',
  profilePicture: 'https://i.imgur.com/hjz36bu.png',
  profileType: 'jobSeeker', // jobSeeker | recruiter
  messagesCount: 2,
};

const App = ({ Component, pageProps }) => (
  <div className="content-wrapper">
    <Sidebar user={MOCKED_USER}>
      Sidebar content
    </Sidebar>
    <Topbar />
    <div className="page-container">
      <div className="page-content">
        <Component {...pageProps} />
      </div>
      <Footer />
    </div>
  </div>
);

export default App;
