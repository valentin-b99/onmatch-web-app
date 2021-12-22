import css from './skillCard.module.scss';

/**
 * SkillCard component.
 *
 * @param {string} src - Define avatar's picture.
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
