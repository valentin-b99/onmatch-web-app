import Input from 'components/input/input';

const DocInput = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Input label="Email" color="blueLight"/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input label="Saisissez votre message ici" type="round"/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input label="Mot de Passe" type="square"/>
    </div>
  </div>
);

export default DocInput;

/*
    <div style={{ margin: '50px 0' }}>
      <Input label="Email" type="light"/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input label="Saisissez votre message ici" type="round"/>
    </div>
    */