/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import css from './checkbox.module.scss';

/**
 * CheckBox component. This component is custom checkBox.
 *
 * @param {string} label - Define the label after the checkbox.
 * @param {string} name - Define the name of the checkbox
 * @param {bool} checked - Define if the checkBox is checked or not
 * @param {bool} disabled - Define if the checkBox is disabled or not
 * @param {Function} onChange - Define event management on Change
 * @param {string} className - Define the additional classNames on the checkBox
*/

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
