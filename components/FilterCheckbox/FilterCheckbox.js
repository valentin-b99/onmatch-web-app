/* eslint-disable jsx-a11y/label-has-associated-control */
import Checkbox from 'components/checkbox/checkbox';
import style from './FilterCheckbox.module.scss';
import { useState } from 'react';

const FilterCheckbox = ({ list, label, onChange }) => {

  const [check, setCheck] = useState(list.map(item => ({
    value: item.value,
    isChecked: item.isChecked,
  }
  )));

  const handleChange = (e) => {
    const value = e.target.id;
    const isChecked = e.target.checked;
    const newCheck = check.map((item) => {
      if (item.value === value) {
        return {
          value: item.value,
          isChecked: isChecked,
        };
      }
      return item;
    }
    );
    setCheck(newCheck);
    const checkedList = newCheck.filter(item => item.isChecked);
    onChange(checkedList);
  };

  return (
    <div className={style.filterCheckbox}>
      <label>{label}</label>
      <div className={style.checkboxList}>
        {list.map(item => (
          <Checkbox
            key={item.value}
            name={item.value}
            label={item.label}
            onChange={handleChange}
            checked={item.isChecked}
            disabled={item.isDisabled}
          />
        ))}
      </div>
    </div>
  );
};


export default FilterCheckbox;
