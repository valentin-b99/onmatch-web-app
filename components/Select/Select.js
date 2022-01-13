import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { useClickAway } from 'react-use';
import { Transition } from 'react-transition-group';
import styles from 'components/Select/Select.module.scss';

// item is like { value: 'key-of-choose-one', label: 'Choose One' }

const Select = ({ selected, setSelected, items }) => {
  const [isActive, setIsActive] = useState(false);
  const ref = useRef(null);

  useClickAway(ref, () => {
    setIsActive(false);
  });

  return (
    <div className={styles.dropdown} ref={ref}>
      <div className={styles.dropdownBtn} onClick={() => setIsActive(!isActive)} aria-hidden="true">
        {selected}
        <i className="omi-chevron-down" />
      </div>
      <Transition in={isActive} timeout={{ appear: 0, enter: 0, exit: 250 }}>
        {state => (
          <div className={`${styles.dropdownContentWrapper} ${styles[state]}`}>
            <div className={styles.dropdownContent}>
              {items.map(item => (
                <div
                  key={item.value}
                  className={`${styles.dropdownItem} ${item.disabled ? styles.disabled : ''}`}
                  onClick={() => {
                    if (item.disabled) return;
                    setSelected(item.value);
                    setIsActive(false);
                  }}
                  aria-hidden="true"
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        )}
      </Transition>
    </div>
  );
};

Select.propTypes = {
  selected: PropTypes.string.isRequired,
  setSelected: PropTypes.func.isRequired,
  items: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    disabled: PropTypes.bool,
  })).isRequired,
};

export default Select;
