import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { useClickAway } from 'react-use';
import styles from 'components/Select/Select.module.scss';


//item is like { value: 'key-of-choose-one', label: 'Choose One' }

const Select = ({ selected, setSelected, items }) => {
  const [isActive, setIsActive] = useState(false);
  const ref = useRef(null);
  useClickAway(ref, () => {
    setIsActive(false);
  });


  return (
    <div className={styles.dropdown} ref={ref}>
      <div className={styles.dropdownBtn} onClick={() => setIsActive(!isActive)}>
        {selected}
        <span>
          <i className='omi-chevron-down' />
        </span>
      </div>
      {isActive && (
        <div className={styles.dropdownContent}>
          {items.map((item, index) => (
            <div
              key={item.value}
              className={(item.disabled ? styles.dropdownItemDisabled : styles.dropdownItem)}
              onClick={() => {
                if (item.disabled) return;
                setSelected(item.value);
                setIsActive(false);
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

Select.propTypes = {
  selected: PropTypes.string,
  setSelected: PropTypes.func,
  items: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.string,
    label: PropTypes.string,
    disabled: PropTypes.bool,
  })),
};

export default Select;