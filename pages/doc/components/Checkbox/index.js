import { useState } from 'react';
import Checkbox from 'components/Checkbox/Checkbox';

const checkbox = () => {

    const [checked, setChecked] = useState(false);
    const [checked2, setChecked2] = useState(true);
    const [checked3, setChecked3] = useState(false);
    

    const onChange = () => {
        setChecked(!checked);
    };
    const onChange2 = () => {
        setChecked2(!checked2);
    };
    const onChange3 = () => {
        setChecked3(!checked3);
    };

    return (
        <div>
            <Checkbox label="1-2 ans" isChecked={checked} onChange={onChange} isDisabled={false} name="test1"/>
            <Checkbox label="Moins de 1 an" isChecked={checked2} onChange={onChange2} isDisabled={false} name="test2"/>
            <Checkbox label="Plus de 2 an" isChecked={checked3} onChange={onChange3} isDisabled name="test3"/>
        </div>
    );
};

export default checkbox;