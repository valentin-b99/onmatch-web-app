import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import useTranslation from 'next-translate/useTranslation';
import LayoutBase from 'components/layouts/Base/Base';
import TopbarCvTheque from 'components/pages/cvtheque/topbarCvTheque';
import SidebarCvTheque from 'components/pages/cvtheque/sidebarCvTheque';
import CvPage from 'components/pages/cvtheque/cv/cvPage';
import { strapi } from 'redux/DataFetcher';

const Cv = () => {
  const router = useRouter();
  const { id } = router.query;
  const [cvTheque, setCvtheque] = useState([]);
  const { t } = useTranslation('cvTheque');

  useEffect(async () => {
    const listCv = await strapi.find('recruiters/cvs');
    setCvtheque(listCv);
  },[]);
  
  const profile = cvTheque.find(p => p.id === parseInt(id, 10));

  if (!profile) {
    return null;
  }
  
  return (
    <LayoutBase
      sidebarContent={<SidebarCvTheque />}
      topbarContent={cvTheque && <TopbarCvTheque profile={cvTheque} />}
      title={`${t('cv')}${profile.name}`}
    >
      {profile && <CvPage profile={profile} />}
    </LayoutBase>
  );
};

export default Cv;
