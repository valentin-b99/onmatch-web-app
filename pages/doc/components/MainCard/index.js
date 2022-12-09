import MainCard from 'components/mainCard/mainCard';

const MainCardDoc = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ margin: '50px 0', width: '100%' }}>
      <MainCard
        firstName="Andrianina"
        lastName="Rakoto-Andriambalo"
        city="Marseille"
        avatar="https://i.imgur.com/fttbGKi.png"
        title="Développeur Web"
        description="Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature.Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature.Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature."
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
          }
        ]}
        buttonRoute="#"
      />
    </div >

    <div style={{ margin: '50px 0', width: '100%' }}>
      <MainCard
        isRecruiter
        companyName="AVISTO"
        city="Aix-en-Provence"
        avatar="https://imgur.com/a/B6u5pyM"
        title="Développeur web full Stack"
        description="Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature."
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
          }
        ]}
        buttonRoute="#"
      />
    </div >


    <div style={{ margin: '50px 0', width: '100%' }}>
      <MainCard
        isRecruiter
        companyName="AVISTO"
        city="Aix-en-Provence"
        avatar="https://imgur.com/a/B6u5pyM"
        title="Développeur web full Stack"
        description="Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature."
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
          }
        ]}
        buttonRoute="#"
      />
    </div >
  </div >
);

export default MainCardDoc;
