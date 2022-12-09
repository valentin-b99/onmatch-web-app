import SearchInput from 'components/input/searchInput';

const InputDoc = () => (
  <div style={{ maxWidth: 400, margin: 'auto', padding: 20, backgroundColor: '#fff' }}>
    <div style={{ margin: '50px 0' }}>
      <SearchInput id="1" label="Text Input" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="2" type="password" label="Password Input" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="3" type="number" label="Number Input" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="4" type="text" label="Value Input" value="42" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="5" label="onChange Input" onChange={e => console.log('New value:', e.target.value)} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="6" label="onFocus Input" onFocus={() => console.log('Input focused!')} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="7" label="onBlur Input" onBlur={() => console.log('Input blured!')} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="8" label="Error Input" error="This is an error" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="9" label="Disabled Input" disabled />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="10" label="MaxLenght 4 Input" maxLength="4" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="11" label="onKeyDown Input" onKeyDown={e => console.log('onKeyDown value:', e.target.value)} />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SearchInput id="12" label="Text Input with icon" withIcon />
    </div>
  </div>
);

export default InputDoc;
