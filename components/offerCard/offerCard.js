import Link from 'next/link';
import Card from 'components/card/card';
import css from './offerCard.module.scss';
import { stringCapitalize } from 'utils/formatTools';

/**
 * offerCard component.
 *
 * @param {string} logo - Define the logo url of the company.
 * @param {string} status - Define the status of the offer (new, current, expired).
 * @param {string} time - Define the time of the offer.
 * @param {string} title - Define the title of the offer.
 * @param {string} link - Define the link of the offer.
*/

const LinkWrapper = ({ url, children }) => (
  <>
    {url ? (
      <Link href={url}>
        <a>
          {children}
        </a>
      </Link>
    ) : children}
  </>
);

const offerCard = ({
  logo,
  status,
  time,
  title,
  link,
}) => {
  // Todo: use translation system
  const statusText = status === 'new' ? 'Nouvelle offre' : status === 'current' ? 'Offre en cours' : 'Offre expirée';

  return (
    <LinkWrapper url={link}>
      <div className={css.offerCard}>
        <Card padding="12-14" shadow="lighter">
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
      </div>
    </LinkWrapper>
  );
};

export default offerCard;
