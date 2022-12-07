import { useState, useEffect } from 'react';

import LayoutBase from 'components/layouts/Base/Base';
import CvThequePage from 'components/pages/cvtheque/cvThequePage';
import SidebarCvTheque from 'components/pages/cvtheque/sidebarCvTheque';
import TopbarCvTheque from 'components/pages/cvtheque/topbarCvTheque';
import { strapi } from 'redux/DataFetcher';

const CvTheque = () => {
  const [cvTheque, setCvtheque] = useState([]);

  useEffect(async () => {
    const listCv = await strapi.find('recruiters/cvs');
    setCvtheque(listCv);
  },[]);
  
  return (
    <LayoutBase
      sidebarContent={cvTheque && <SidebarCvTheque value={cvTheque}/>}
      topbarContent={<TopbarCvTheque />}
      title="CvThèque"
    >
      {cvTheque && <CvThequePage listCvs={cvTheque} />}
    </LayoutBase>
  );
};

export default CvTheque;
