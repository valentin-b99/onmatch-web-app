import Link from 'next/link';
import style from './offerCard.module.scss';
import Card from 'components/card/card';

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
    const statusText = status === 'new' ? 'Nouvelle offre' : status === 'current' ? 'Offre en cours' : 'Offre expirée'; // Todo: use translation system
    const stringCapitalize = str => str.charAt(0).toUpperCase() + str.slice(1);

    return (
        <LinkWrapper url={link}>
            <div className={style.offerCard}>
                <Card padding="12-14" shadow="lighter">
                    <div className={style.offerCardHeader}>
                        <div className={style.offerCardTitle}>
                            {title}
                        </div>
                        <div className={style[`status${stringCapitalize(status)}`]}>
                            {statusText}
                        </div>
                    </div>
                    <div className={style.offerCardLogo}>
                        <img src={logo} alt="logo" />
                    </div>
                    <div className={style.offerCardTime}>
                        {time}
                    </div>
                </Card>
            </div>
        </LinkWrapper>
    );
};

export default offerCard;