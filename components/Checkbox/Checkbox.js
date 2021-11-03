import React from 'react';
import PropTypes from 'prop-types'
import styles from './Checkbox.module.scss'

const Checkbox = ({label, checked}) => {
    
    const handleCheckboxChange = (event) => {
        const {checked} = event.target;
    }
    return (
        <div className={`form-group form-check ${styles.checkbox}`} >
            <input type="checkbox" defaultChecked={checked} onChange={handleCheckboxChange}/>
            <label>{label}</label>
        </div>
    )
};

Checkbox.propTypes = {
    label: PropTypes.string.isRequired,
    checked: PropTypes.bool.isRequired
};

export default Checkbox 