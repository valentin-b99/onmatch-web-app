import DocOnMatchSubcriptionCard from 'components/OnMatchSubcriptionCard/OnMatchSubcriptionCard';

const OnMatchSubcriptionCard = () => (
  <div style={{maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <DocOnMatchSubcriptionCard border="black" >
        <DocOnMatchSubcriptionCard.Title>
          Standard
        </DocOnMatchSubcriptionCard.Title>
        <DocOnMatchSubcriptionCard.Body>
          1 semaine d’accés à notre CVTchèque !
        </DocOnMatchSubcriptionCard.Body>
      </DocOnMatchSubcriptionCard>
    </div>
    
    <div style={{ margin: '50px 0' }}>
      <DocOnMatchSubcriptionCard border="blue" color="blue">
        <DocOnMatchSubcriptionCard.Title color="blue">
          Blue
        </DocOnMatchSubcriptionCard.Title>
        <DocOnMatchSubcriptionCard.Body>
          1 mois de CVThèque + annonces boostées !
        </DocOnMatchSubcriptionCard.Body>
      </DocOnMatchSubcriptionCard>
    </div>

    <div style={{ margin: '50px 0' }}>
      <DocOnMatchSubcriptionCard border="blueLight" color="blue">
        <DocOnMatchSubcriptionCard.Title color="blueLight">
          Diamant
        </DocOnMatchSubcriptionCard.Title>
        <DocOnMatchSubcriptionCard.Body>
        6 mois de CVThèque  + annonces boostées ! 
        </DocOnMatchSubcriptionCard.Body>
      </DocOnMatchSubcriptionCard>
    </div>
  </div>
);

export default OnMatchSubcriptionCard;
