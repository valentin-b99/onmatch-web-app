import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import PropTypes from 'prop-types';
import { useClickAway } from 'react-use';
import styles from 'components/Select/Select.module.scss';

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
          {Items.map(option => (
            <div
              onClick={() => {
                setSelected(option);
                setIsActive(false);
              }}
              className={styles.dropdownItem}>
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

Select.propTypes = {
    selected: PropTypes.string.isRequired,
    setSelected: PropTypes.func.isRequired,
    Items: PropTypes.arrayOf(PropTypes.string).isRequired,
    disabled: PropTypes.bool.isRequired,
};

export default Select;