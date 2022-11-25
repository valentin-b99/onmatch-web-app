import { useState, useEffect } from 'react';
import LayoutBase from 'components/layouts/Base/Base';
import SidebarHome from 'components/pages/home/sidebarHome';
import TopbarHome from '../components/pages/home/topbarHome';
import HomePage from 'components/pages/home/homePage';

import { strapi } from 'redux/DataFetcher';
// TODO
const CARDS_JOB_SEEKER = [
  {
    id: 1,
    companyName: 'AVISTO',
    city: 'Aix-en-Provence',
    avatar: 'https://www.avisto.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg',
    title: 'Développeur web full Stack',
    // eslint-disable-next-line max-len
    description: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',
    details: [
      {
        id: 1,
        text: 'Type de Contrat',
        label: 'CDD',
      },
      {
        id: 2,
        text: 'Prise de poste',
        label: 'Immédiate',
      },
      {
        id: 3,
        text: 'Formation',
        label: 'BAC+4',
      },
      {
        id: 4,
        text: 'Expérience',
        label: 'Développement Web: 1 an',
      },
      {
        id: 5,
        text: 'Salaire (en euros)',
        label: '25K/30K annuel',
      },
    ],
    skills: [
      {
        id: 1,
        icon: 'https://imgur.com/a/sqdkUV7',
        title: 'React',
      },
      {
        id: 2,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
        title: 'PHP',
      },
      {
        id: 3,
        icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
        title: 'Node',
      },
      {
        id: 4,
        icon: 'https://i.imgur.com/6hLcxfc.png',
        title: 'Anglais',
        subtitle: 'Courant',
      },
    ],
    buttonRoute: '#',
  },
  {
    id: 2,
    companyName: 'THALES',
    city: 'Marignane',
    avatar: 'https://www.avisto.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg',
    title: 'Développeur Java',
    // eslint-disable-next-line max-len
    description: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',
    details: [
      {
        id: 1,
        text: 'Type de Contrat',
        label: 'CDD',
      },
      {
        id: 2,
        text: 'Prise de poste',
        label: 'Immédiate',
      },
      {
        id: 3,
        text: 'Formation',
        label: 'BAC+4',
      },
      {
        id: 4,
        text: 'Expérience',
        label: 'Développement Web: 1 an',
      },
      {
        id: 5,
        text: 'Salaire (en euros)',
        label: '25K/30K annuel',
      },
    ],
    skills: [
      {
        id: 1,
        icon: 'https://imgur.com/a/sqdkUV7',
        title: 'React',
      },
      {
        id: 2,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
        title: 'PHP',
      },
      {
        id: 3,
        icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
        title: 'Node',
      },
      {
        id: 4,
        icon: 'https://i.imgur.com/6hLcxfc.png',
        title: 'Anglais',
        subtitle: 'Courant',
      },
    ],
    buttonRoute: '#',
  },
];

// eslint-disable-next-line no-unused-vars
const CARDS_RECRUITER = [
  {
    firstName: 'Andrianina',
    lastName: 'Rakoto-Andriambalo',
    city: 'Marseille',
    avatar: 'https://i.imgur.com/fttbGKi.png',
    title: 'Développeur Web',
    description: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, '
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',
    details: [
      {
        id: 1,
        text: 'École actuelle',
        label: 'Epitech',
      },
      {
        id: 2,
        text: 'Société actuelle',
        label: 'Epitech',
      },
      {
        id: 3,
        text: "À postulé à l'offre",
        label: 'Développeur Web Full Stack H/F',
      },
    ],
    skills: [
      {
        id: 1,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
        title: 'PHP',
      },
      {
        id: 2,
        icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
        title: 'Node',
      },
      {
        id: 3,
        icon: 'https://i.imgur.com/6hLcxfc.png',
        title: 'Anglais',
        subtitle: 'Courant',
      },
    ],
    buttonRoute: '#',
  },
  {
    firstName: 'Jean',
    lastName: 'Michel',
    city: 'Aix-en-Provence',
    avatar: 'https://i.imgur.com/fttbGKi.png',
    title: 'Développeur Java',
    description: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, '
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',
    details: [
      {
        id: 1,
        text: 'École actuelle',
        label: 'Epitech',
      },
      {
        id: 2,
        text: 'Société actuelle',
        label: 'Epitech',
      },
      {
        id: 3,
        text: "À postulé à l'offre",
        label: 'Développeur Web Full Stack H/F',
      },
    ],
    skills: [
      {
        id: 1,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
        title: 'PHP',
      },
      {
        id: 2,
        icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
        title: 'Node',
      },
      {
        id: 3,
        icon: 'https://i.imgur.com/6hLcxfc.png',
        title: 'Anglais',
        subtitle: 'Courant',
      },
    ],
    buttonRoute: '#',
  },
];

const Home = () => {

  const [cards, setCards] = useState([]);
  const [meInformation, setMeInformation]=useState([]);
    
  useEffect(async () => {
    const cards = await strapi.find('recruiters/job-seekers');
    setCards(cards);
    console.log("ICICICICCI", cards);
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
