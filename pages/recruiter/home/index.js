import Home from 'components/pages/recruiter/home/home';
import Base from 'components/layouts/Base/Base';

const HomePage = () => (
  <Base
    sidebarContent="3 personnes ont postulées pour vos offres. Découvrez-les !"
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    <Home 
      firstName="Andrew"
      lastName="Jacobi"
      city="Marseille"
      avatar="https://i.imgur.com/fttbGKi.png"
      title="Développeur Web"
      description="Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
      espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature.
      Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
      espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature.
      Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
      espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature."
      details={[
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
      ]}
      skills={[
        {
          id: '1',
          icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
          title: 'PHP',
        },
        {
          id: '2',
          icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
          title: 'Node',
        },
        {
          id: '3',
          icon: 'https://i.imgur.com/6hLcxfc.png',
          title: 'Anglais',
          subtitle: 'Courant',
        },
      ]}
      buttonText="Voir l'entretient vidéo avec Andrew"
      buttonRoute="https://imgur.com/a/pSOSfGl"
    />
  </Base>
);

export default HomePage;