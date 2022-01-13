import { useState } from 'react';
import Tabbar from 'components/tabbar/tabbar';
import Style from './tabbar.module.scss';

const TabbarDoc = () => {
  const [activeKey, setActiveKey] = useState('title-1');

  return (
    <div className={Style.tabbar}>
      <Tabbar
        tabs={[
          { key: 'title-1', title: (
            <div>
              <i className="omi-file" />
              &nbsp;
              Mes candidatures
            </div>
          ) },
          { key: 'title-2', title: (
            <div>
              <i className="omi-bubble" />
              &nbsp;
              Mes messages
            </div>
          ) },
          { key: 'title-3', title: 'Mon CV' },
        ]}
        onClick={newKey => setActiveKey(newKey)}
      />
      <div className={Style.tabbarContent}>
        {activeKey === 'title-1' && <div>Mes candidatures</div>}
        {activeKey === 'title-2' && <div>Mes messages</div>}
        {activeKey === 'title-3' && <div>Mon CV</div>}
      </div>
    </div>
  );
};

export default TabbarDoc;
