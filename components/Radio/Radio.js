import PropTypes from 'prop-types';
import style from './Radio.module.scss';

const Radio = ({ checked, disabled, label, name, changed, value }) => {
    return (
        <div className={style.radioButton}>
            <input
                name={name}
                id={name}
                onChange={changed}
                value={value}
                type="radio"
                checked={checked}
                disabled={disabled}
            />
            <label htmlFor={name}>{label}</label>
        </div>
    );
};

Radio.propTypes = {
    isChecked: PropTypes.bool,
    disabled: PropTypes.bool,
    label: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    changed: PropTypes.func.isRequired,
    value: PropTypes.string.isRequired,
};

export default Radio;