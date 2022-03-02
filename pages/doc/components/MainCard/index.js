import MainCard from 'components/mainCard/mainCard';

const MainCardDoc = () => (
  <div style={{ maxWidth: 447, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <MainCard
        username="andrew-jacobi"
        name="Andrew Jacobi"
        localisation="Marseille"
        avatar="https://i.imgur.com/fttbGKi.png"
        profession="Développeur Web"
        resume="https://imgur.com/a/pSOSfGl"
        offer="Développeur web full Stack"
        offerLink="https://www.e-epitech.com/Offre/Details/92008"
        skillsText="Les compétences de "
        buttonText="Voir l'entretient vidéo avec Andrew"
        skills={[
          'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
          'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
          'https://i.imgur.com/6hLcxfc.png',
        ]}
      />
    </div>
  </div>
);

export default MainCardDoc;
