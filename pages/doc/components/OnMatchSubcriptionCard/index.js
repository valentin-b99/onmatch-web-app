import LayoutOnMatchSubcriptionCard from 'components/OnMatchSubcriptionCard/OnMatchSubcriptionCard';

const OnMatchSubcriptionCard = () => (
  <>
  <LayoutOnMatchSubcriptionCard border="black">
    <LayoutOnMatchSubcriptionCard.Title>
      Standard
    </LayoutOnMatchSubcriptionCard.Title>
    <LayoutOnMatchSubcriptionCard.Body>
      1 semaine d’accés à notre CVTchèque !
    </LayoutOnMatchSubcriptionCard.Body>
  </LayoutOnMatchSubcriptionCard>
  
  <LayoutOnMatchSubcriptionCard border="blue" color="blue">
    <LayoutOnMatchSubcriptionCard.Title color="blue">
      Blue
    </LayoutOnMatchSubcriptionCard.Title>
    <LayoutOnMatchSubcriptionCard.Body>
      1 mois de CVThèque + annonces boostées !
    </LayoutOnMatchSubcriptionCard.Body>
  </LayoutOnMatchSubcriptionCard>

  <LayoutOnMatchSubcriptionCard border="blueLight" color="blue">
    <LayoutOnMatchSubcriptionCard.Title color="blueLight">
      Diamant
    </LayoutOnMatchSubcriptionCard.Title>
    <LayoutOnMatchSubcriptionCard.Body>
    6 mois de CVThèque  + annonces boostées ! 
    </LayoutOnMatchSubcriptionCard.Body>
  </LayoutOnMatchSubcriptionCard>
</>
);

export default OnMatchSubcriptionCard;
