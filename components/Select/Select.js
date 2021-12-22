import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import PropTypes from 'prop-types';
import { useClickAway } from 'react-use';
import styles from 'components/Select/Select.module.scss';


//item is like { value: 'Choose One', label: 'Choose One' }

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
        <span className="fas fa-caret-down"><FontAwesomeIcon icon={faCaretDown} /></span>
      </div>
      {isActive && (
        <div className={styles.dropdownContent}>
        {/* don't show the item 1*/}
          {items.map((item, index) => (
            <div
              key={index}
              className={styles.dropdownItem}
              disabled={item.disabled}
              onClick={() => {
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