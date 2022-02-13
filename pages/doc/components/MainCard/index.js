import MainCard from 'components/mainCard/mainCard';

const MainCardDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <MainCard
        username="andrew-jacobi"
        name="Andrew Jacobi"
        localisation="Marseille ~35 km"
        avatar="https://i.imgur.com/fttbGKi.png"
        skillsText="Les compétences de "
        buttonText="Voir l'entretient vidéo avec andrew"
        skills={[
          'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
          'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
          'https://i.imgur.com/6hLcxfc.png',
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <MainCard
        username="andrew-jacobi"
        name="Michael Jacobi"
        localisation="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
        skillsText="Les compétences de "
        buttonText="Voir l'entretient vidéo avec andrew"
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
