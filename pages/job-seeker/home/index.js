import Base from 'components/layouts/Base/Base';
import HomePage from 'components/pages/job-seeker/home/home';

const Home = () => (
  <Base
    sidebarContent="Voici les dernières offres d'emploie selon vos préférences."
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    <HomePage 
      isRecruiter
      companyName="AVISTO"
      city="Aix-en-Provence"
      avatar="https://www.avisto.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg"
      title="Développeur web full Stack"
      description="
          Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
        espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.
          Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
        espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.
          Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
        espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature."
      details={[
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
      ]}
      skills={[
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
      ]}
      buttonRoute="#"
    />
  </Base>
);

export default Home;
//