import OfferCard from 'components/offerCard/offerCard';

/**
 * SidebarContent page's component.
 *
 * @param {Object[]} offers - Define the list of offersCard avaible in the sidebar content
*/

const SidebarContent = ({
  offers = [],
}) => (
  <>
    {offers.map(offer => (
      <OfferCard
        key={offer.id}
        logo={offer.logo}
        status={offer.status}
        time={offer.time}
        title={offer.title}
        route={offer.route}
        className="spacing"
        backgroundHover="GreyExtraLightHoverDarken"
      />
    ))}
  </>
);

export default SidebarContent;