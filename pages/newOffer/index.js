import SidebarContent from 'components/pages/newOffer/sidebarContent';
import TopbarContent from 'components/pages/newOffer/topbarContent';
import Base from 'components/layouts/Base/Base';
import NewOfferPage from 'components/pages/newOffer/newOffer';

const NewOffer = () => (
  <Base
    sidebarContent={<SidebarContent />}
    topbarContent={<TopbarContent />}
    title="New Offer"
  >
    <NewOfferPage />
  </Base>
);

export default NewOffer;
