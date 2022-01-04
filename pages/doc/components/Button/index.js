import Button from 'components/button/button';

const DocButton = () => (
  <>
  <div style={{ maxWidth: 135, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Button/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Button>
        Continuer
      </Button> 
    </div>

    <div style={{ margin: '50px 0' }}>
      <Button background='blue'>
        Continuer
      </Button>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Button background='black'>
        Continuer
      </Button>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Button background="green" img='https://i.ibb.co/yh2cQgB/thumbs-down-silhouette-1.png'/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Button small={true} img='https://i.ibb.co/1zCVp5d/Frame.png'/>
    </div>
  </div>

  <div style={{ maxWidth: 325, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Button small={true} background='blue'>
        Voir l'entretient vidéo de julien
      </Button>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Button border='black' background='greyMiddle' color="blue" >
        Black border Grey background and blue text
      </Button>
    </div>
  </div>
  </>
);

  export default DocButton;