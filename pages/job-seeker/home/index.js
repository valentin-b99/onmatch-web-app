import Base from 'components/layouts/Base/Base';
import HomePage from 'components/pages/job-seeker/home/home';

const Home = () => (
  <Base
    sidebarContent="Voici les dernières offres d'emploie selon vos préférences."
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    <HomePage />
  </Base>
);

export default Home;
//