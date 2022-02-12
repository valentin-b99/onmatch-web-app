import Textarea from 'components/textarea/textarea';

const TextareaDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Textarea id="1" placeholder="Email" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="2" placeholder="Blue Textarea" color="blue" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="3" placeholder="Saisissez votre message ici" shape="round" autoresize={true} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="3" placeholder="Light blue Label" color="blueLight" />
    </div>
  </div>
);

export default TextareaDoc;
