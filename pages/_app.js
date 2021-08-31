import Sidebar from 'components/layouts/Sidebar/Sidebar';
import Topbar from 'components/layouts/Topbar/Topbar';

import '../styles/globals.scss';

const App = ({ Component, pageProps }) => (
  <div className="content-wrapper">
    <Sidebar />
    <Topbar />
    <Component {...pageProps} />
  </div>
);

export default App;
