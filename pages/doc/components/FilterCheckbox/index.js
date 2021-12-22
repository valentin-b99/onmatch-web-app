import { useState } from 'react';
import FilterCheckbox from 'components/FilterCheckbox/FilterCheckbox';

const filterCheckbox = () => {
    const list = [
        {
            value: '1',
            label: 'Moins d\'un an',
            isChecked: false,
            isDisabled: false,
        },
        {
            value: '2',
            label: '1-2 ans',
            isChecked: false,
            isDisabled: false,
        },
        {
            value: '3',
            label: '3-5 ans',
            isChecked: false,
            isDisabled: false,
        },
        {
            value: '4',
            label: '6-10 ans',
            isChecked: false,
            isDisabled: false,
        },
        {
            value: '5',
            label: 'Plus de 10 ans',
            isChecked: false,
            isDisabled: false,
        },
        {
            value: '6',
            label: 'Plus de 50 ans',
            isChecked: false,
            isDisabled: true,
        },

    ];
    const [checked, setChecked] = useState(list.map(item => item.isChecked));
    
    const onChange = (value, isChecked) => {
        const newChecked = checked.map((item, index) => {
            if (value === item.value) {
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