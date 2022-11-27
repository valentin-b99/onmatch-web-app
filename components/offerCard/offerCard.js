import { useRouter } from 'next/router';

import Link from 'next/link';
import Card from 'components/card/card';
import css from './offerCard.module.scss';
import { stringCapitalize } from 'utils/formatTools';


const LinkWrapper = ({ route, children }) => (
  <>
    {route ? (
      <Link href={route}>
        <a>
          {children}
        </a>
      </Link>
    ) : children}
  </>
);

/**
 * OfferCard component.
 *
 * @param {string} logo - Define the logo url of the company.
 * @param {string} status - Define the status of the offer (new, current, expired).
 * @param {string} time - Define the time of the offer.
 * @param {string} title - Define the title of the offer.
 * @param {string} route - Define the route of the offer.
*/
const OfferCard = ({
  logo,
  status = 'new',
  time,
  title,
  route,
  className,
  backgroundHover,
}) => {
  const router = useRouter();
  const statusText = status === 'new' ? 'Nouvelle offre' : status === 'current' ? 'Offre en cours' : 'Offre cloturée';

  return (
    <LinkWrapper route={route}>
      <Card
        padding="12-14"
        shadow="extraLighter"
        className={`${css.offerCard} ${css[className]}`}
        backgroundHover={backgroundHover}
      >
        <div className={css.offerCardHeader}>
          <div className={css.offerCardTitle}>
            {title}
          </div>
          <div className={css[`status${stringCapitalize(status)}`]}>
            {statusText}
          </div>
        </div>
        <div className={css.offerCardLogo}>
          <img src={logo} alt="logo" />
        </div>
        <div className={css.offerCardTime}>
          {time}
        </div>
      </Card>
    </LinkWrapper>
  );
};

export default OfferCard;
