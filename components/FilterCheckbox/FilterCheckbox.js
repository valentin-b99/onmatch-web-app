import PropTypes from 'prop-types';
import Checkbox from 'components/Checkbox/Checkbox';
import style from './FilterCheckbox.module.scss';

const FilterCheckbox = ({ list, onChange, label }) => {
    return (
      <div className={style.filterCheckbox}>
        <label>{label}</label>
        {list.map((item, index) => (
          <Checkbox
            id={item.id}
            label={item.label}
            onChange={onChange}
            isChecked={item.isChecked}
            isDisabled={item.isDisabled}
          />
        ))}
      </div>
    );
  };

FilterCheckbox.propTypes = {
    list: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            label: PropTypes.string,
            isChecked: PropTypes.bool,
            isDisabled: PropTypes.bool,
        })
    ).isRequired,
    onChange: PropTypes.func.isRequired,
    label: PropTypes.string.isRequired,
};

export default FilterCheckbox;