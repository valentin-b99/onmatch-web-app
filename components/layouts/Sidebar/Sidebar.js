import Navbar from './components/Nabvar';

import css from './Sidebar.module.scss';

const Sidebar = () => (
  <div className={css.wrapper}>
    <div className={css.top}>
      <img src="https://i.imgur.com/hjz36bu.png" alt="user" />
      <h3>Bonjour Julien</h3>
    </div>
    <Navbar />
  </div>
);

export default Sidebar;
