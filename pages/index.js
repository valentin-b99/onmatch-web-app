import { useState, useEffect } from 'react';
import LayoutBase from 'components/layouts/Base/Base';
import SidebarHome from 'components/pages/home/sidebarHome';
import TopbarHome from '../components/pages/home/topbarHome';
import HomePage from 'components/pages/home/homePage';

import { strapi } from 'redux/DataFetcher';

const Home = () => {

  const [cards, setCards] = useState([]);
  const [meInformation, setMeInformation]=useState([]);
    
  useEffect(async () => {
    const card = await strapi.find('recruiters/job-seekers');
    setCards(card);
  }, []);
  return (
    <LayoutBase meInfos={meInformation}
      sidebarContent={<SidebarHome />}
      topbarContent={<TopbarHome />}
      title="Accueil"
    >
      {cards &&<HomePage isRecruiter cards={cards}/>}
    </LayoutBase>
    
  );
};

export default Home;
