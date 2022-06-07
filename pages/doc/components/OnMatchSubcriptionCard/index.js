import OnMatchSubscriptionCard from 'components/onMatchSubscriptionCard/onMatchSubscriptionCard';

const OnMatchSubscriptionCardDoc = () => (
  <div style={{maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <OnMatchSubscriptionCard formule="standard" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <OnMatchSubscriptionCard formule="blue" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <OnMatchSubscriptionCard formule="diamant" />
    </div>
  </div>
);

export default OnMatchSubscriptionCardDoc;
