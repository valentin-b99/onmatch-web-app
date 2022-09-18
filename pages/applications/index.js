import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';

import { strapi } from 'redux/DataFetcher';
import { update as updateUser } from 'redux/user/actions';

import Base from 'components/layouts/Base/Base';
import SidebarContent from 'components/pages/applications/sidebarContent';
import TopbarContent from 'components/pages/applications/topbarContent';


const Applications = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(async () => {
    const applications = await strapi.find('/job-seekers/job-offers/applications');

    await dispatch(updateUser({ applications }));
    if (applications?.[0]) {
      router.push('/applications/[id]', `/applications/${applications[0].id}`);
    }
  }, []);

  return (
    <Base
      sidebarContent={<SidebarContent />}
      topbarContent={<TopbarContent />}
      title="Applications"
    >

    </Base>
  );
};

export default Applications;
