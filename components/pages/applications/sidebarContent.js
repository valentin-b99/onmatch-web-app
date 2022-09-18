import OfferCard from 'components/offerCard/offerCard';

/**
 * SidebarContent page's component.
 *
 * @param {Object[]} offers - Define the list of offersCard avaible in the sidebar content.
 * @param {number} offer.id - Define a key id for each offer of the list.
 * @param {string} offer.logo - Define each offers' logo.
 * @param {string} offer.status - Define each offers' status (new, current, expired).
 * @param {string} offer.time - Define each offers' time since publication.
 * @param {string} offer.title - Define each offer' title.
 * @param {string} offer.route - Define each offers' link leading to more detailed display of it.
 *
*/

const SidebarContent = ({
  offers = [],
}) => (
  offers.map(offer => (
    <OfferCard
      key={offer.id}
      logo={offer.jobOffer.company.logo.url}
      status={offer.status}
      time={offer.createdAt}
      title={offer.jobOffer.title}
      route={`/applications/${offer.id}`}
      className="spacing"
      backgroundHover="GreyExtraLightHoverDarken"
    />
  ))
);

export default SidebarContent;
