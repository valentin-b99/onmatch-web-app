import { useState } from 'react';
import Checkbox from 'components/checkbox/checkbox';

const CheckboxDoc = () => {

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
            <Checkbox label="1-2 ans" checked={checked} onChange={onChange} disabled={false} name="test1" />
            <Checkbox label="Moins de 1 an" checked={checked2} onChange={onChange2} disabled={false} name="test2" />
            <Checkbox label="Plus de 2 an" checked={checked3} onChange={onChange3} disabled name="test3" />
        </div>
    );
};

export default CheckboxDoc;
