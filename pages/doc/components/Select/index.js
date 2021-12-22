import { useState } from 'react';
import Select from 'components/Select/Select';

const select = () => {
    const [selected, setSelected] = useState('Choose One');
    const [selected2, setSelected2] = useState('Choose One');
    
    // Create a objet with a value, label and disabled props
    const items = [
        { value: 'Option 1', label: 'Option 1' },
        { value: 'Option 2', label: 'Option 2' },
        { value: 'Option 3', label: 'Option 3' },
        { value: 'Option 4', label: 'Option 4' },
        { value: 'Option 5', label: 'Option 5' },
        { value: 'Option 6', label: 'Option 6', disabled: true },
    ];
    const items2 = [
        { value: 'Option 1', label: 'Option 1' },
        { value: 'Option 2', label: 'Option 2' },
        { value: 'Option 3', label: 'Option 3' },
        { value: 'Option 4', label: 'Option 4' },
        { value: 'Option 5', label: 'Option 5' },
        { value: 'Option 6', label: 'Option 6' },
        { value: 'Option 7', label: 'Option 7' },
        { value: 'Option 8', label: 'Option 8' },
        { value: 'Option 9', label: 'Option 9' },
        { value: 'Option 10', label: 'Option 10' },
        { value: 'Option 11', label: 'Option 11' },
        { value: 'Option 12', label: 'Option 12' },
        { value: 'Option 13', label: 'Option 13' },
        { value: 'Option 14', label: 'Option 14' },
        { value: 'Option 15', label: 'Option 15' },
        { value: 'Option 16', label: 'Option 16' },
    ];

    return (
        <div style={{ display: 'flex' }}>
            <div style={{ marginRight: '20px' }}>
                <Select selected={selected} setSelected={setSelected} items={items} />
            </div>
            <Select selected={selected2} setSelected={setSelected2} items={items2} />
        </div>
    );
};

export default select;
