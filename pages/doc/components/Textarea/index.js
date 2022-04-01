import Textarea from 'components/textarea/textarea';

const TextareaDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Textarea id="1" label="Classic TextArea" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="2" type="text" label="Value Input" value="42" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="3" label="onChange Input" onChange={e => console.log('New value:', e.target.value)} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="4" label="onFocus Input" onFocus={() => console.log('Input focused!')} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="5" label="onBlur Input" onBlur={() => console.log('Input blured!')} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="6" label="onKeyDown Input" onKeyDown={e => console.log('onKeyDown value:', e.target.value)} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="7" label="Error Input" error="This is an error" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="8" label="Disabled Input" disabled />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="9" label="MaxLenght 4 Input" maxLength="4" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="10" label="Min Lines 1" minLine="1" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="11" label="Max Lines 1" maxLine="1" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="12" label="No Resize" noResize />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="12" label="Auto Resize" autoResize />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="13" label="Min Lines 1 + Auto Resize + No Resize" minLine="1" autoResize noResize />
    </div>

    <div style={{ margin: '50px 0' }}>
      <Textarea id="14" placeholder="No Label, with Placeholder" />
    </div>
  </div>
);

export default TextareaDoc;
