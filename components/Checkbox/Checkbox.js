import React from 'react';
import PropTypes from 'prop-types';
import styles from './Checkbox.module.scss';

const Checkbox = ({ label, isChecked, name, isDisabled, onChange }) => {
    
    return (
        <div className={`form-group form-check ${styles.checkbox}`} >
            <input
            type="checkbox"
            name={name}
            id={name}
            defaultChecked={isChecked}
            onChange={onChange}
            disabled={isDisabled}
            />
            <label htmlFor={name}>
                <span />
                {label}
            </label>
        </div>
    );
};

Checkbox.propTypes = {
    label: PropTypes.string.isRequired,
    isChecked: PropTypes.bool.isRequired,
    name: PropTypes.string.isRequired,
    isDisabled: PropTypes.bool.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default Checkbox; 
