import DocOnMatchSubcriptionCard from 'components/OnMatchSubcriptionCard/OnMatchSubcriptionCard';

const OnMatchSubcriptionCard = () => (
  <div style={{maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <DocOnMatchSubcriptionCard formule="Standard" border="black">
          Présentez vous brièvement.
      </DocOnMatchSubcriptionCard>
    </div>

    <div style={{ margin: '50px 0' }}>
      <DocOnMatchSubcriptionCard formule="Blue" border="blue">
          Présentez vous brièvement.
      </DocOnMatchSubcriptionCard>
    </div>

    <div style={{ margin: '50px 0' }}>
      <DocOnMatchSubcriptionCard formule="Diamant" border="blueLight  ">
          Présentez vous brièvement.
      </DocOnMatchSubcriptionCard>
    </div>
  </div>
);

export default OnMatchSubcriptionCard;
