import MainCard from 'components/mainCard/mainCard';

const MainCardDoc = () => (
  <div style={{ maxWidth: 447, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <MainCard
        username="andrew-jacobi"
        name="Andrianina Rakoto-Andriambalo"
        localisation="Marseille"
        avatar="https://i.imgur.com/fttbGKi.png"
        profession="Développeur Web"
        job="Développeur web full Stack"
        jobLink="https://fr.wikipedia.org/wiki/D%C3%A9veloppeur_full_stack"
        resume="https://imgur.com/a/pSOSfGl"
        skillsText="Les compétences de Andrew"
        skills={[
          ["https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png", "PHP"],
          ["https://valentin-bonnet.net/assets/images/skills/development/node-js.png", "Node"],
          ["https://i.imgur.com/6hLcxfc.png", "Anglais", "(courant)"]
        ]}
        buttonText="Voir l'entretient vidéo avec Andrew"
      />
    </div >

    <div style={{ margin: '50px 0' }}>
      <MainCard
        username="avisto"
        name="AVISTO"
        localisation="Aix-en-Provence"
        avatar="data:image/png;base64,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"
        avatarBorder
        offerTitle="Développeur web full Stack"
        offerDesc="Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature."
        offerLink="https://www.e-epitech.com/Offre/Details/92008"
        offers={[
          ["Type de Contrat", "CDD"],
          ["Prise de poste", "Immédiate"],
          ["Formation", "BAC+4"],
          ["Expérience", "Développement Web: 1 an"],
          ["Salaire (en euros)", "25K/30K annuel"],
        ]}
        skillsText="Compétence requises"
        skills={[
          ["https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png", "React"],
          ["https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png", "PHP"],
          ["https://valentin-bonnet.net/assets/images/skills/development/node-js.png", "Node"],
          ["https://i.imgur.com/6hLcxfc.png", "Anglais", "(courant)"]
        ]}
        buttonText="En savoir plus"
      />
    </div >
  </div >
);

export default MainCardDoc;