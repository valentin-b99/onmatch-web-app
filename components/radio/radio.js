import PropTypes from 'prop-types';
import css from './radio.module.scss';

const Radio = ({ checked, disabled, label, name, onChange, value }) => (
  <div className={css.radioButton}>
    <input
      name={name}
      id={name}
      onChange={onChange}
      value={value}
      type="radio"
      checked={checked}
      disabled={disabled}
    />
    <label htmlFor={name}>{label}</label>
  </div>
);

Radio.propTypes = {
  checked: PropTypes.bool,
  disabled: PropTypes.bool,
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
};

Radio.defaultProps = {
  checked: false,
  disabled: false,
};

export default Radio;
