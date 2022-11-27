import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import SidebarContent from 'components/pages/offers/sidebarContent';
import TopbarContent from 'components/pages/offers/topbarContent';
import OffersPage from 'components/pages/offers/offers';
import Base from 'components/layouts/Base/Base';
import { strapi } from 'redux/DataFetcher';

const Offers = () => {

  const [offers, setOffers] = useState([]);
  const [offer, setOffer] = useState(null);

  useEffect(async () => {
    const jobOffers = await strapi.find('recruiters/job-offers');
    setOffers(jobOffers);
  }, []);

  const router = useRouter();
  const { id } = router.query;

  useEffect(async () => {
    if(id) { 
      const offerId = await strapi.findOne('recruiters/job-offers', id);
      setOffer(offerId);
    }
  }, [id]);

  return(
    offers && <Base
      sidebarContent={<SidebarContent offers={offers}/>}
      topbarContent={offer && <TopbarContent title={offer.title} logo={offer.company.logo.url}/>} 
      title="Offers" 
    >
      {offer &&<OffersPage 
        companyName={offer.company.name}
        city={offer.company.city}
        avatar={offer.company.logo.url}
        title={offer.title}
        description={offer.description}
        details={offer.jobPositionTakings}
        skills={offer.jobOfferSkills}
      />}
    </Base>
  );
};

export default Offers;