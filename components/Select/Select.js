import { useState } from "react";
import styles from "components/Select/Select.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import PropTypes from "prop-types"
import OnClickOutside from "react-onclickoutside";

const Select = ({ selected, setSelected, Items }) => {
  const [isActive, setIsActive] = useState(false);
  Select.handleClickOutside = () => setIsActive(false)

  return (
    <div className={styles.dropdown}>
      <div className={styles.dropdownBtn} onClick={(e) => setIsActive(!isActive)}>
        {selected}
        <span className="fas fa-caret-down"><FontAwesomeIcon icon={faCaretDown}></FontAwesomeIcon></span>
      </div>
      {isActive && (
        <div className={styles.dropdownContent}>
          {Items.map((option) => (
            <div
              onClick={(e) => {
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
}

const clickOutsideConfig = {
    handleClickOutside: () => Select.handleClickOutside,
}

Select.propTypes = {
    selected: PropTypes.string.isRequired,
    setSelected: PropTypes.func.isRequired,
    Items: PropTypes.arrayOf(PropTypes.string).isRequired
}

export default OnClickOutside(Select, clickOutsideConfig);