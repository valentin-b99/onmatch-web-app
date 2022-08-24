import { useRouter } from 'next/router';

import LayoutBase from 'components/layouts/Base/Base';
import TopbarCvTheque from 'components/pages/cvtheque/topbarCvTheque';
import SidebarCvTheque from 'components/pages/cvtheque/sidebarCvTheque';
import CvPage from 'components/pages/cvtheque/cv/cvPage';

import { PROFILES } from './index';

const Cv = () => {
  const router = useRouter();
  const { id } = router.query;

  const profile = PROFILES.find(p => p.id === parseInt(id, 10));

  if (!profile) {
    return null;
  }

  return (
    <LayoutBase
      sidebarContent={<SidebarCvTheque />}
      topbarContent={<TopbarCvTheque profile={profile} />}
      title={`Cv : ${profile.name}`}
    >
      <CvPage profile={profile} />
    </LayoutBase>
  );
};

export default Cv;
