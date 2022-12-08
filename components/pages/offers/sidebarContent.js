import { handleTimeStamp } from 'utils/formatTools';

import OfferCard from 'components/offerCard/offerCard';

/**
 * SidebarContent page's component.
 *
 * @param {Object[]} offers - Define the list of offersCard avaible in the sidebar content
 * @param {number} offer.id - Define a key id for each offer of the list.
 * @param {string} offer.logo - Define each offers' logo.
 * @param {string} offer.status - Define each offers' status (new, current, expired).
 * @param {string} offer.time - Define each offers' time since publication.
 * @param {string} offer.title - Define each offer' title.
 * @param {string} offer.route - Define each offers' link leading to more detailed display of it.
*/

const getOfferStatus = offer => (
  offer.isActive 
    ? handleTimeStamp(offer.updatedAt) > 1 ? 'current' 
      : 'new'
    : 'closed'
);


const SidebarContent = ({
  offers = [],
}) => (
  offers.map(offer => (
    <OfferCard
      key={offer.id}
      logo={offer.company.logo.url}
      status={getOfferStatus(offer)}
      time={offer.updatedAt}
      title={offer.title}
      route={`/offers?id=${  offer.id}`}
      className="spacing"
      backgroundHover="GreyExtraLightHoverDarken"
    />
  ))
);

export default SidebarContent;