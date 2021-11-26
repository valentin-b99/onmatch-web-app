import css from './card.module.scss';

const Card = ({
  border,
  children,
}) => (
  <div className={css[`card-${border ?? 'noborder'}`]}>
    {children}
  </div>
);

export default Card;