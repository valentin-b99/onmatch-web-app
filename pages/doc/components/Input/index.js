import Input from 'components/input/input';

const DocInput = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Input id="1" label="Email" color="blue" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="2" label="Email" color="blueLight" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="3" label="Saisissez votre message ici" type="round" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="4" label="Mot de passe" />
    </div>
  </div>
);

export default DocInput;
