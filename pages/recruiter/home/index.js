import Home from 'components/pages/recruiter/home/home';
import Base from 'components/layouts/Base/Base';

const HomePage = () => (
  <Base
    sidebarContent="3 personnes ont postulées pour vos offres. Découvrez-les !"
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    <Home 
      username="andrew-jacobi"
      name="Andrew Jacobi"
      localisation="Marseille"
      avatar="https://i.imgur.com/fttbGKi.png"
      profession="Développeur Web"
      job="Développeur web full Stack"
      jobLink="https://fr.wikipedia.org/wiki/D%C3%A9veloppeur_full_stack"
      resume="https://imgur.com/a/pSOSfGl"
      skillsText="Les compétences de Andrew"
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