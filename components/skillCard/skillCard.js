import css from './skillCard.module.scss';

/**
 * SkillCard component.
 *
 * @param {string} img - Define the image of the technologie.
 * @param {string} title - Define the title of the technologie.
 * @param {string} subtitle - Define the subtitle of the technologie.
 * @param {string} size - Define the size of the card.
*/

const SkillCard = ({
  img,
  title,
  subtitle,
  size = 'large',
}) => (
  <div className={`${css.skillCard} ${css[size]}`}>
    <div className={css.icon} style={{ backgroundImage: `url(${img})` }} />
    {size === 'large' && (
      <div className={css.texts}>
        <div className={css.title}>{title}</div>
        <div className={css.subtitle}>{subtitle}</div>
      </div>
    )}
  </div>
);

export default SkillCard;
