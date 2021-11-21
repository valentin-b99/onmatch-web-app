import Checkbox from 'components/Checkbox/Checkbox';

const FilterCheckbox = ({ list, onChange }) => {
    return (
      <div className="filter-checkbox">
        {list.map((item, index) => (
          <Checkbox
            id={index}
            label={item.label}
            onChange={onChange}
            isChecked={item.isChecked}
            isDisabled={item.isDisabled}
          />
        ))}
      </div>
    );
  };

export default FilterCheckbox;