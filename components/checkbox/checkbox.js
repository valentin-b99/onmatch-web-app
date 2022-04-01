/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import css from './checkbox.module.scss';

const Checkbox = ({ label, checked, name, disabled, onChange, className = '' }) => (
  <div className={`form-group form-check ${css.checkbox} ${className}`}>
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
      <span dangerouslySetInnerHTML={{ __html: label }} />
    </label>
  </div>
);

export default Checkbox;
