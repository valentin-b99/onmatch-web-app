import LayoutBase from 'components/layouts/Base/Base';
import SidebarHome from 'components/pages/home/sidebarHome';
import TopbarHome from '../components/pages/home/topbarHome';
import HomePage from 'components/pages/home/homePage';

const Home = () => (
  <LayoutBase
    sidebarContent={<SidebarHome />}
    topbarContent={<TopbarHome />}
    title="Accueil"
  >
    <HomePage />
  </LayoutBase>
);

export default Home;
