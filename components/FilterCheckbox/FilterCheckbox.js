/* eslint-disable jsx-a11y/label-has-associated-control */
import PropTypes from 'prop-types';
import Checkbox from 'components/Checkbox/Checkbox';
import style from './FilterCheckbox.module.scss';

const FilterCheckbox = ({ list, onChange, label }) => (
  <div className={style.filterCheckbox}>
    <label>{label}</label>
    <div className={style.checkboxList}>
      {list.map(item => (
        <Checkbox
          key={item.value}
          name={item.value}
          label={item.label}
          onChange={onChange}
          checked={item.isChecked}
          disabled={item.isDisabled}
        />
      ))}
    </div>
  </div>
);

FilterCheckbox.propTypes = {
  list: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string,
      isChecked: PropTypes.bool,
      isDisabled: PropTypes.bool,
    })
  ).isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
};

export default FilterCheckbox;
