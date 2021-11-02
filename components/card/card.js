import css from './card.module.scss';

const Card = ({
  border,
  id,
}) => (
  <div 
    className={css.card} 
    id={id} 
    style={border ? { border: '1px solid black' } : null} />
);

export default Card;
