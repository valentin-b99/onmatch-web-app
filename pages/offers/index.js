import SidebarContent from 'components/pages/offers/sidebarContent';
import TopbarContent from 'components/pages/offers/topbarContent';
import OffersPage from 'components/pages/offers/offers';
import Base from 'components/layouts/Base/Base';

import { strapi } from 'redux/DataFetcher';
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [offer, setOffer] = useState(null);

  useEffect(async () => {
    const offers = await strapi.find('recruiters/job-offers');
    setOffers(offers);
  }, []);

  const router = useRouter()
  const { id } = router.query

  useEffect(async () => {
    if(id) { 
      const offer = await strapi.findOne('recruiters/job-offers', id);
      setOffer(offer);
    }
  }, [id]);

  return(
    offers && <Base
      sidebarContent={<SidebarContent offers={offers}/>}
      topbarContent={offer && <TopbarContent title={offer.title} logo={offer.company.logo.url}/>} 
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
        questions={offer.jobOfferQuestions}
      />}
  </Base>
  );
}

export default Offers;