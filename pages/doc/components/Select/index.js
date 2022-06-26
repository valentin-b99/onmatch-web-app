import { useState } from 'react';
import Select from 'components/select/select';

const SelectDoc = () => {
  const [selected, setSelected] = useState('Choose One');
  const [selected2, setSelected2] = useState('Choose One');

  const items = [
    { value: 'option-1', label: 'Option 1' },
    { value: 'option-2', label: 'Option 2' },
    { value: 'option-3', label: 'Option 3' },
    { value: 'option-4', label: 'Option 4' },
    { value: 'option-5', label: 'Option 5' },
    { value: 'option-6', label: 'Option 6', disabled: 'true' },
  ];
  const items2 = [
    { value: 'option-1', label: 'Option 1' },
    { value: 'option-2', label: 'Option 2' },
    { value: 'option-3', label: 'Option 3' },
    { value: 'option-4', label: 'Option 4' },
    { value: 'option-5', label: 'Option 5' },
    { value: 'option-6', label: 'Option 6' },
    { value: 'option-7', label: 'Option 7' },
    { value: 'option-8', label: 'Option 8' },
    { value: 'option-9', label: 'Option 9' },
    { value: 'option-10', label: 'Option 10' },
    { value: 'option-11', label: 'Option 11' },
    { value: 'option-12', label: 'Option 12' },
    { value: 'option-13', label: 'Option 13' },
    { value: 'option-14', label: 'Option 14' },
    { value: 'option-15', label: 'Option 15' },
    { value: 'option-16', label: 'Option 16' },
  ];

  return (
    <div style={{ display: 'flex', marginTop: 10, marginLeft: 10 }}>
      <div style={{ width: 400, marginRight: '20px' }}>
        <Select selected={selected} setSelected={setSelected} items={items} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', width: 400, marginRight: '20px' }}>
        <Select selected={selected2} setSelected={setSelected2} items={items2} />
        <Select selected={selected2} setSelected={setSelected2} items={items2} />
        <Select selected={selected2} setSelected={setSelected2} items={items2} />
      </div>
    </div>
  );
};

export default SelectDoc;
