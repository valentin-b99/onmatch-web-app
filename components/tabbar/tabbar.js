import { useState } from 'react';
import css from './tabbar.module.scss';

/**
 * Tabbar component.
 *
 * @param {Object} tabs - Define each tabs of tabbar.
 * @param {Object} tab.key - Define the tab's key for mapping on display.
 * @param {Object} tab.tile - Define the tabs title
 * @param {Function} onClick - Define component behaviour on click event. 
 * Set component display on clicked tab.
 */

const Tabbar = ({ tabs, onClick }) => {
  const [activeKey, setActiveKey] = useState(tabs[0].key);

  const handleClick = (e, key) => {
    e.preventDefault();
    onClick(key);
    setActiveKey(key);
  };

  return (
    <div className={css.tabbar}>
      {tabs.map(({ key, title }) => (
        <a
          key={key}
          href={`#${key}`}
          className={`${css.tab} ${activeKey === key ? css.active : ''}`}
          onClick={e => handleClick(e, key)}
        >
          <span className={css.title}>{title}</span>
        </a>
      ))}
    </div>
  );
};

export default Tabbar;
