import useTranslation from 'next-translate/useTranslation';
import css from './topbarContent.module.scss';

/**
 * TopbarContent page's component.
 *
 * @param {string} title - Define the title show of the currently open offersCard
 * @param {string} logo - Define the icon show of the currently open offersCard
*/

const TopbarContent = ({
  title,
  logo,
}) => {
  const { t } = useTranslation('offers');

  return (
    <div className={css.topbarNewOffer}>
      <h3>Nouvelle offre d&apos;emplois</h3>
    </div>
  );
};

export default TopbarContent;
