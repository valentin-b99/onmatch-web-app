import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

import { strapi } from 'redux/DataFetcher';

import SidebarContent from 'components/pages/offers/sidebarContent';
import TopbarContent from 'components/pages/offers/topbarContent';
import OffersPage from 'components/pages/offers/offers';
import Base from 'components/layouts/Base/Base';


/** TODO
 * - Display questions and answers on clic on ApplicationCard 
 */

const Offers = () => {
  const router = useRouter();
  const { id } = router.query;
  
  const [offers, setOffers] = useState([]);
  const [offer, setOffer] = useState(null);
  const [applications, setApplications] = useState([]);


  useEffect(async () => {
    const jobOffers = await strapi.find('recruiters/job-offers');
    
    setOffers(jobOffers);
  }, []);


  useEffect(async () => {
    if(id) { 
      const jobOffer = await strapi.findOne('recruiters/job-offers', id);
      setOffer(jobOffer);
    }
  }, [id]);

  useEffect(async () => {
    if(id) { 
      const jobApplications = await strapi.find(`recruiters/job-offers/${id}/applications`);
      setApplications(jobApplications);
    }
  }, [id]);

  return(
    offers && <Base
      sidebarContent={<SidebarContent offers={offers}/>}
      topbarContent={offer 
        ? <TopbarContent title={offer.title} logo={offer.company.logo.url}/> 
        : <TopbarContent title="Offers"/>} 
      title="Offers" 
    >
      {offer && <OffersPage 
        companyName={offer.company.name}
        city={offer.company.city}
        avatar={offer.company.logo.url}
        title={offer.title}
        description={offer.description}
        contract={offer.jobContract}
        minPositionTakings={offer.jobPositionTakings[0]}
        maxPositionTakings={offer.jobPositionTakings[1]}
        educationRequired={offer.educationsRequired}
        experienceRequired={offer.experiencesRequired}
        salary={offer.jobSalary}
        skills={offer.jobOfferSkills}
        applications={applications}
        questions={offer.jobOfferQuestions}
      />}
    </Base>
  );
};

export default Offers;