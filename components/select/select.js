import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { useClickAway } from 'react-use';
import { Transition } from 'react-transition-group';
import css from './select.module.scss';

/**
 * Select component. This component is custom Select.
 *
 * @param {Object} items - Define items of the Select component.
 * @param {string} item.value - Define value of each choice of component.
 * @param {string} item.label - Define the label's content of component.
 * @param {bool} item.disabled - Define state of component. (true: avaible, false: disable)
 */

const Select = ({ selected, setSelected, items, index = 10 }) => {
  const [isActive, setIsActive] = useState(false);
  const ref = useRef(null);

  useClickAway(ref, () => {
    setIsActive(false);
  });

  return (
    <div className={css.dropdown} style={{ zIndex: index }} ref={ref}>
      <div className={css.dropdownBtn} onClick={() => setIsActive(!isActive)} aria-hidden="true">
        {items.find(i => i.value === selected)?.label ?? selected}
        <i className="omi-chevron-down" />
      </div>
      <Transition in={isActive} timeout={{ appear: 0, enter: 0, exit: 250 }}>
        {state => (
          <div className={`${css.dropdownContentWrapper} ${css[state]}`}>
            <div className={css.dropdownContent}>
              {items.map(item => (
                <div
                  key={item.value}
                  className={`${css.dropdownItem} ${item.disabled ? css.disabled : ''}`}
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
