import Link from 'next/link';
import useTranslation from 'next-translate/useTranslation';

import Card from 'components/card/card';
import css from './offerCard.module.scss';

import { handleTimeStamp, stringCapitalize } from 'utils/formatTools';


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
  status,
  time,
  title,
  route,
  className,
  backgroundHover,
}) => {
  const { t } = useTranslation('offers');
  const validStatus = ['new', 'current', 'expired'];
  const statusText  = validStatus.includes(status) ? t(status) : 'Unknown';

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
          {status 
            && <div className={css[`status${stringCapitalize(status)}`]}>
              {statusText}
            </div>
          }
        </div>
        <div className={css.offerCardLogo}>
          <img src={logo} alt="logo" />
        </div>
        <div className={css.offerCardTime}>
          {t('thereWas')}
          {t('common:spacing')}
          {handleTimeStamp(time)}
          {t('common:spacing')}
          {t('hours')}
        </div>
      </Card>
    </LinkWrapper>
  );
};

export default OfferCard;
