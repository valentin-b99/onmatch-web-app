import PropTypes from 'prop-types';
import css from './radio.module.scss';

/**
 * Radio component. This component is custom Radio.
 *
 * @param {string} label - Define the label after the Radio.
 * @param {string} name - Define the name of the Radio
 * @param {string} value - Define the value of the Radio
 * @param {bool} checked - Define if the Radio is checked or not
 * @param {bool} disabled - Define if the Radio is disabled or not
 * @param {Function} onChange - Define component behaviour on change event. 
 * Change value and style of component (turn uncheck to checked)
*/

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
