import React from 'react';
import PropTypes from 'prop-types';
import styles from './Checkbox.module.scss';

const Checkbox = ({ label, checked, name, disabled, onChange }) => {

    return (
        <div className={`form-group form-check ${styles.checkbox}`} >
            <input
                type="checkbox"
                name={name}
                id={name}
                defaultChecked={checked}
                onChange={onChange}
                disabled={disabled}
            />
            <label htmlFor={name}>
                <span className='customCheckbox' />
                {label}
            </label>
        </div>
    );
};

Checkbox.propTypes = {
    label: PropTypes.string.isRequired,
    checked: PropTypes.bool.isRequired,
    name: PropTypes.string.isRequired,
    disabled: PropTypes.bool.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default Checkbox; 