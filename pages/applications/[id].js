import { useDispatch } from 'react-redux';

import { strapi } from 'redux/DataFetcher';
import { update as updateUser } from 'redux/user/actions';
import { getUser } from 'redux/user/selector';

import Base from 'components/layouts/Base/Base';
import ApplicationsPage from 'components/pages/applications/applications';
import SidebarContent from 'components/pages/applications/sidebarContent';
import TopbarContent from 'components/pages/applications/topbarContent';
import { useEffect, useMemo } from 'react';


const Application = ({ id }) => {
  const dispatch = useDispatch();
  const currentUser = getUser();

  useEffect(async () => {
    const applications = await strapi.find('/job-seekers/job-offers/applications');

    await dispatch(updateUser({ applications }));
  }, []);

  const application = useMemo(() => currentUser.applications?.find(a => a.id === id), [currentUser.applications]);

  return (
    <Base
      sidebarContent={<SidebarContent offers={application}/>}
      topbarContent={<TopbarContent title={application?.jobOffer.title} logo={application?.jobOffer.company.logo.url}/>}
      title="Applications"
    >
      {application && (
        <ApplicationsPage
          companyName={application.jobOffer.company.name}
          city={application.jobOffer.company.city}
          avatar={application.jobOffer.company.logo.url}
          title={application.jobOffer.title}
          description={application.jobOffer.description}
          details={application.details}
          skills={application.skills}
          questions={application.questions}
          status={application.status}
        />
      )}
    </Base>
  );
};

export const getServerSideProps = ({ params: { id } }) => {
  return {
    props: { id },
  };
};

export default Application;
