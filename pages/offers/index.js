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

  return(
    offers && <Base
      sidebarContent={<SidebarContent offers={offers}/>}
      topbarContent={offer
        ? <TopbarContent title={offer.title} logo={offer.company.logo.url}/>
        : <TopbarContent title="Offers"/>}
      title="Offers"
    />
  );
};

export default Offers;
