import React from 'react';
import css from './checkbox.module.scss';

const Checkbox = ({ label, checked, name, disabled, onChange }) => (
  <div className={`form-group form-check ${css.checkbox}`}>
    <input
      type="checkbox"
      name={name}
      id={name}
      defaultChecked={checked}
      onChange={onChange}
      disabled={disabled}
    />
    <label htmlFor={name}>
      <span className={css.customCheckbox} />
      {label}
    </label>
  </div>
);

export default Checkbox;
