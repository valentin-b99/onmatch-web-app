import Textarea from 'components/textarea/textarea';

const DocTextarea = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Textarea label="Email"/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea label="Blue Textarea" color="blue"/>
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea label="Light blue Label" color="blueLight"/>
    </div>
</div>
);

export default DocTextarea;
