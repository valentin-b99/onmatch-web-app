import PropTypes from 'prop-types';
import style from './Radio.module.scss';

const Radio = ({ isSelected, isDisabled, label, id, changed, value }) => {
    return (
        <div className={style.radioButton}>
            <input
            id={id}
            onChange={changed}
            value={value}
            type="radio"
            checked={isSelected}
            disabled={isDisabled}
            />
            <label htmlFor={id}>{label}</label>
        </div>
    );
};

Radio.propTypes = {
    isChecked: PropTypes.bool,
    disabled: PropTypes.bool,
    label: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    changed: PropTypes.func.isRequired,
    value: PropTypes.string.isRequired,
};

export default Radio;