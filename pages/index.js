import LayoutBase from 'components/layouts/Base/Base';

const Home = () => (
  <LayoutBase
    sidebarContent="Home page sidebar content"
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    Home page
  </LayoutBase>
);

export default Home;
