import Textarea from 'components/textarea/textarea';

const TextareaDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Textarea id="1" label="Email"/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="2" label="Blue Textarea" color="blue"/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="3" label="Light blue Label" color="blueLight"/>
    </div>
  </div>
);

export default TextareaDoc;
