import Base from 'components/layouts/Base/Base';
import ApplicationsPage from 'components/pages/applications/applications';
import OfferCard from 'components/offerCard/offerCard';

const OFFERS = [ 
  {
    id: 1,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
    status: 'new',
    time: 'il y a 48 minutes',
    title: 'Développeur web fullstack',
    route: '#/1',
    companyName: 'Tales',
    city: 'Aix-en-Provence',
    description:
      'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',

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
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png',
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
  },
  {
    id: 2,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
    status: 'current',
    time: 'il y a 1 heure',
    title: 'Agent télécommunication',
    route: '#/2',
    companyName: 'ORGANILOG',
    city: 'Saint Nazaire',
    description: 
      'La solution de gestion d\'interventions Organilog est une application professionnelle'
      + 'disponible sur web et mobile.' 
      + 'Organilog révolutionne l\'approche métier des travailleurs itinérants.'
      + 'Fort d\'un concept moderne, avec une approche d\'évolution constante,' 
      + 'nous recherchons un·e Développeur·euse PHP, pour favoriser l\'évolution de notre plateforme.'
      + 'Poste à pourvoir soit en télétravail, soit dans nos bureaux près de Saint Nazaire.',
    details: [
      {
        id: 1,
        text: 'Type de Contrat',
        label: 'CDD',
      },
      {
        id: 2,
        text: 'Prise de poste',
        label: 'mars/avril 2022',
      },
      {
        id: 3,
        text: 'Horaire',
        label: 'Lundi-Vendredi - 9h-18h',
      },
      {
        id: 4,
        text: 'Formation',
        label: 'Diplôme Développement Web BAC+3',
      },
      {
        id: 5,
        text: 'Expérience',
        label: 'Développement Web : 6 mois',
      },
      {
        id: '6',
        text: 'Salaire (en euros)',
        label: '32K/38K annuel',
      },
    ],
    skills: [
      {
        id: 1,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 
        title: 'React', 
      },
      {
        id: 2,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 
        title: 'PHP', 
      },
      {
        id: 3,
        icon: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
        title: 'MySQL', 
      },
      {
        id: 4,
        icon: 'https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 
        title: 'Shopify', 
      },
      ['additionnal skills for example'],
      [''],
      [''],
      [''],
      [''],
      [''],
    ],
    questions: [
      {
        id: 1,
        text: 'Présentez vous brièvement.',
      },
      {
        id: 2,
        text: 'Présentez vos diplômes.',
      },
      {
        id: 3,
        text: 'Présentez vos expériences professionelles.',
      },
      {
        id: 4,
        text: 'Présentez vos vision de notre companie.',
      },
      {
        id: 5,
        text: 'Quels sont vos compétences en Javascript ?',
      },
      {
        id: 6,
        text: 'Qui êtes-vous ?',
      },
    ],
  },
  {
    id: 3,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
    status: 'expired',
    time: 'il y a 22 jours',
    title: 'Développeur web',
    route: '#/3',
    companyName: 'SELLTIM',
    city: 'Lanester',
    avatar: 'https://imgur.com/a/Q7W3IjQ',
    description:
      'Sous la responsabilité du responsable web' 
      + 'vous êtes en charge de développer des sites internet,'
      + 'sites vitrine, sites e-commerce ou click and collect.'
      + 'Nous développons des sites notamment sous Wordpress, Woo commerce, Prestashop, Shopify.',
    details: [
      {
        id: 1,
        text: 'Type de Contrat',
        label: 'CDD',
      },
      {
        id: 2,
        text: 'Prise de poste',
        label: 'mars/avril 2022',
      },
      {
        id: 3,
        text: 'Durée contrat',
        label: '4 mois',
      },
      {
        id: 4,
        text: 'Formation',
        label: 'Diplôme Développement Web BAC+3',
      },
      {
        id: 5,
        text: 'Expérience',
        label: 'Développement Web: 1 an',
      },
      {
        id: 6,
        text: 'Salaire (en euros)',
        label: '25K/30K annuel',
      },
    ],
    skills: [
      {
        id: 1,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 
        title: 'React', 
      },
      {
        id: 2,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 
        title: 'PHP', 
      },
      {
        id: 3,
        icon: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
        title: 'MySQL', 
      },
      {
        id: 4,
        icon: 'https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 
        title: 'Shopify', 
      },
    ],
  },
];

const Messages = ({ offers = OFFERS }) => (
  <Base
    sidebarContent={
      <>
        {offers.map(offer => (
          <OfferCard
            key={offer.id}
            logo={offer.logo}
            status={offer.status}
            time={offer.time}
            title={offer.title}
            route={offer.route}
            className="spacing"
            backgroundHover="GreyExtraLightHoverDarken"
          />
        ))}
      </>
    }
    topbarContent={<h3>Applications</h3>}
    title="Applications"
  >
    <ApplicationsPage
      companyName={offers[0].companyName}
      city={offers[0].city}
      avatar={offers[0].logo}
      title={offers[0].title}
      description={offers[0].description}
      details={offers[0].details}
      skills={offers[0].skills}
      questions={offers[0].questions}
      status={offers[0].status}
    />
  </Base>
);

export default Messages;