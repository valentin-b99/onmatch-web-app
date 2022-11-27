import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

import LayoutBase from 'components/layouts/Base/Base';
import TopbarCvTheque from 'components/pages/cvtheque/topbarCvTheque';
import SidebarCvTheque from 'components/pages/cvtheque/sidebarCvTheque';
import CvPage from 'components/pages/cvtheque/cv/cvPage';
import { strapi } from 'redux/DataFetcher';

import { PROFILES } from './index';

const Cv = () => {

  const router = useRouter();
  const { id } = router.query;
  const [cvThèque, setCvthèque] = useState([]);
  
  useEffect(async () => {
    const listCv = await strapi.find('recruiters/cvs');
    setCvthèque(listCv);
  },[]);

  useEffect(async () => {
    const listCv = await strapi.find('recruiters/cvs');
    setCvthèque(listCv);
  },[]);
  const profile = cvThèque.find(p => p.id === parseInt(id, 10));

  if (!profile) {
    return null;
  }
  return (
    <LayoutBase
      sidebarContent={<SidebarCvTheque />}
      topbarContent={cvThèque &&<TopbarCvTheque profile={cvThèque} />}
      title={`Cv : ${profile.name}`}
    >
       {profile &&<CvPage profile={profile} />}
    </LayoutBase>
  );
};

export default Cv;
