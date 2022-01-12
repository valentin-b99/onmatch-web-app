import { useState } from 'react';
import styles from './tabbar.module.scss';

const Tabbar = ({ tabs, onClick }) => {
    const [activeKey, setActiveKey] = useState(tabs[0].key);
    
    const handleClick = (e, key) => {
        e.preventDefault();
        onClick(key);
        setActiveKey(key);
    };

    return (
        <div className={styles.tabbar}>
            {tabs.map(({ key, title }) => (
                <a
                    key={key}
                    href={`#${key}`}
                    className={`${styles.tab} ${activeKey === key ? styles.active : ''}`}
                    onClick={e => handleClick(e, key)}
                >
                    <span className={styles.title}>{title}</span>
                </a>
            ))}
        </div>
    );
};

export default Tabbar;