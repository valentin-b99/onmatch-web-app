import OnMatchSubcriptionCard from 'components/OnMatchSubcriptionCard1/OnMatchSubcriptionCard';

const OnMatchSubcriptionCardDoc = () => (
  <div style={{maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <OnMatchSubcriptionCard formule="standard" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <OnMatchSubcriptionCard formule="blue" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <OnMatchSubcriptionCard formule="diamant" />
    </div>
  </div>
);

export default OnMatchSubcriptionCardDoc;
