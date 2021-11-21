import { useState } from 'react';
import FilterCheckbox from 'components/FilterCheckbox/FilterCheckbox';

const filterCheckbox = () => {
    const list = [
        {
            id: '1',
            label: 'Moins d\'un an',
            isChecked: false,
            isDisabled: false,
        },
        {
            id: '2',
            label: '1-2 ans',
            isChecked: false,
            isDisabled: false,
        },
        {
            id: '3',
            label: '3-5 ans',
            isChecked: false,
            isDisabled: false,
        },
        {
            id: '4',
            label: '6-10 ans',
            isChecked: false,
            isDisabled: false,
        },
        {
            id: '5',
            label: 'Plus de 10 ans',
            isChecked: false,
            isDisabled: false,
        },
    ];
    const [checked, setChecked] = useState(list.map(item => item.isChecked));
    
    const onChange = (id, isChecked) => {
        const newChecked = checked.map((item, index) => {
            if (id === item.id) {
                return { ...item, isChecked };
            }
            return item;
        });
        setChecked(newChecked);
    };

    return (
        <div>
            <FilterCheckbox list={list} onChange={onChange} checked={checked} label="Année d'expérience professionelle"/>
        </div>
    );
};

export default filterCheckbox;