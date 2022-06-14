import Button from 'components/button/button';

const DocButton = () => (
  <>
    <div style={{ maxWidth: 135, margin: '50px auto' }}>
      <div style={{ margin: '50px 0' }}>
        <Button primary route="/login">
          Continuer
        </Button>
      </div>

      <div style={{ margin: '50px 0' }}>
        <Button secondary>
          Continuer
        </Button>
      </div>

      <div style={{ margin: '50px 0' }}>
        <Button tertiary>
          Continuer
        </Button>
      </div>

      <div style={{ margin: '50px 0' }}>
        <Button background="green" icon="thumb-up" />
      </div>

      <div style={{ maxWidth: 325, margin: '50px auto' }}>
        <div style={{ margin: '50px 0' }}>
          <Button size="small" background="white" color="blueLight" shadow="lighter" small icon="star" />
        </div>
      </div>
    </div>

    <div style={{ maxWidth: 325, margin: '50px auto' }}>
      <div style={{ margin: '50px 0' }}>
        <Button size="large" icon="check">
          Se Connecter
        </Button>
      </div>
    </div>

    <div style={{ maxWidth: 325, margin: '50px auto' }}>
      <div style={{ margin: '50px 0' }}>
        <Button size="large" icon="check" disabled>
          Se Connecter
        </Button>
      </div>
    </div>
  </>
);

export default DocButton;
