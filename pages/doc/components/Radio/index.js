import { useState } from 'react';
import Radio from 'components/Radio/Radio';

const radio = () => {
    const [value, setValue] = useState('1');

    const radioChange = event => {
        setValue(event.target.value);
    };

    return (
        <div>
            <Radio id="1" value="1" isSelected={value === '1'} changed={radioChange} label="Option 1"/>
            <Radio id="2" value="2" isSelected={value === '2'} changed={radioChange} label="Option 2"/>
            <Radio id="3" value="3" isSelected={value === '3'} changed={radioChange} label="Option 3"/>
            <Radio id="4" value="4" isSelected={value === '4'} changed={radioChange} label="Option 4" isDisabled />
        </div>
    );
};

export default radio;