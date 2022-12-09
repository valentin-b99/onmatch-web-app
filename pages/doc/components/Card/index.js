import Card from 'components/card/card';

const DocCard = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Card />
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
      <Card shadow="lighter">
        Lighter shadow
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card shadow="strong">
        Strong shadow
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card background="greyLight">
        Background greyLight
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card padding="12-14">
        Padding 12-14
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card padding="15-20">
        Padding 15-20
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card padding="28-28">
        Padding 28-28
      </Card>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Card backgroundHover="GreyExtraLightHoverDarken">
        Hover greyExtraLight
      </Card>
    </div>
  </div>
);

export default DocCard;
