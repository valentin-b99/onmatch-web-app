const OMIS = [
  'thumb-up',
  'send',
  'full-screen',
  'volume',
  'chevron-right',
  'play',
  'paper-clip',
  'chevron-down',
  'add-rounded-full',
  'phone-call',
  'microphone',
  'arrow-right',
  'file',
  'home',
  'settings',
  'bubble',
  'books',
  'times',
  'eye',
  'paper-clip',
  'map-point',
  'pen',
  'star',
  'large-left-arrow',
  'video-camera',
  'add-rounded-border',
  'search',
];

const indexToSplit = Math.round(OMIS.length / 2);
const firstArr = OMIS.slice(0, indexToSplit);
const secondArr = OMIS.slice(indexToSplit + 1);

const OmiDoc = () => (
  <div style={{ display: 'flex' }}>
    <div style={{ width: '50%' }}>
      {firstArr.map(icon => (
        <>
          <i className={`omi-${icon} omi-2x`} />
          <h3 style={{ display: 'inline-block' }}>&nbsp;omi-{icon}</h3>
          <hr />
        </>
      ))}
    </div>

    <div style={{ width: '50%' }}>
      {secondArr.map(icon => (
        <>
          <i className={`omi-${icon} omi-2x`} />
          <h3 style={{ display: 'inline-block' }}>&nbsp;omi-{icon}</h3>
          <hr />
        </>
      ))}
    </div>
  </div>
);

export default OmiDoc;
