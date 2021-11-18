import { useState } from 'react';
import Select from 'components/Select/Select';

const select = () => {
    const [selected, setSelected] = useState('Choose One');
    const [selected2, setSelected2] = useState('Choose One');
    const Items = ['Select 1', 'Select 2', 'Select 3', 'Select 4'];
    const Items2 = ['Select 1', 'Select 2', 'Select 3', 'Select 4', 'Select 5', 'Select 6', 'Select 7', 'Select 8', 'Select 9', 'Select 10', 'Select 11', 'Select 12', 'Select 13', 'Select 14', 'Select 15', 'Select 16', 'Select 17', 'Select 18', 'Select 19', 'Select 20'];
    
    return (
        <div style={{ display: 'flex' }}>
            <Select selected={selected} setSelected={setSelected} Items={Items} />
            <Select selected={selected2} setSelected={setSelected2} Items={Items2} />
        </div>
    );
};

export default select;
