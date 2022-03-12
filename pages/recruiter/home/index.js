import Base from 'components/layouts/Base/Base';
import HomePage from 'components/pages/recruiter/home/home';

const Home = () => (
  <Base
    sidebarContent="3 personnes ont postulées pour vos offres. Découvrez-les !"
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    <HomePage />
  </Base>
);

export default Home;
//