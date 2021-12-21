import Card from 'components/card/card';

const DocCard = () => (
  <div style={{     maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Card/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card border="black">
        Black bordered card
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card border="blueLight">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card shadow="strong">
        Strong shadow
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card padding="28-28">
        Large padding
      </Card>
    </div>
  </div>
);

export default DocCard;
