import { useState } from 'react';
import Radio from 'components/radio/radio';

const RadioDoc = () => {
  const [value, setValue] = useState('1');

  const radioChange = event => {
    setValue(event.target.value);
  };

  return (
    <div>
      <Radio name="1" value="1" checked={value === '1'} onChange={radioChange} label="Option 1" />
      <Radio name="2" value="2" checked={value === '2'} onChange={radioChange} label="Option 2" />
      <Radio name="3" value="3" checked={value === '3'} onChange={radioChange} label="Option 3" />
      <Radio name="4" value="4" checked={value === '4'} onChange={radioChange} label="Option 4" disabled />
    </div>
  );
};

export default RadioDoc;
