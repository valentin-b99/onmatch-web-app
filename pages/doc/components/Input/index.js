import Input from 'components/input/input';

const InputDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Input id="1" label="Text Input" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="2" type="password" label="Password Input" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="3" type="number" label="Number Input" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="4" type="text" label="Value Input" value="42" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="5" label="onChange Input" onChange={e => console.log('New value:', e.target.value)} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="6" label="onFocus Input" onFocus={() => console.log('Input focused!')} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="7" label="onBlur Input" onBlur={() => console.log('Input blured!')} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="8" label="Error Input" error="This is an error" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="9" label="Disabled Input" disabled />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="10" label="MaxLenght 4 Input" maxLength="4" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Input id="11" label="onKeyDown Input" onKeyDown={e => console.log('onKeyDown value:', e.target.value)} />
    </div>
  </div>
);

export default InputDoc;
