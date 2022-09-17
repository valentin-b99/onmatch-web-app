import css from './skillCard.module.scss';

/**
 * SkillCard component.
 *
 * @param {string} img - Define the image of the technologie.
 * @param {string} content - Define the text inside (replace img)
 * @param {string} title - Define the title of the technologie.
 * @param {string} subtitle - Define the subtitle of the technologie.
 * @param {string} size - Define the size of the card. (small [28x28]px / large [52x52])
 * @param {string} className - Define the className of the card.
*/

const SkillCard = ({
  img,
  content,
  title,
  subtitle,
  size = 'large',
  className = '',
}) => (
  <div className={`${css.skillCard} ${css[size]} ${className}`}>
    {content ? (
      <div className={css.icon}>{content}</div>
    ) : (
      <div className={css.icon} style={{ backgroundImage: `url(${img})` }} />
    )}
    {size === 'large' && (
      <div className={css.texts}>
        <div className={css.title}>{title}</div>
        <div className={css.subtitle}>{subtitle}</div>
      </div>
    )}
  </div>
);

export default SkillCard;
