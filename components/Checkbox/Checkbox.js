import React from 'react';
import PropTypes from 'prop-types';
import styles from './Checkbox.module.scss';

const Checkbox = ({ label, isChecked, id, isDisabled }) => {
    
    const handleCheckboxChange = event => {
        const { isChecked } = event.target;
    };
    return (
        <div className={`form-group form-check ${styles.checkbox}`} >
            <input type="checkbox"
            id={id}
            defaultChecked={isChecked}
            onChange={handleCheckboxChange}
            disabled={isDisabled}/>
            <label htmlFor={id}>
                <span />
                {label}
            </label>
        </div>
    );
};

Checkbox.propTypes = {
    label: PropTypes.string.isRequired,
    isChecked: PropTypes.bool.isRequired,
    id: PropTypes.string.isRequired,
    isDisabled: PropTypes.bool.isRequired,
};

export default Checkbox; 
