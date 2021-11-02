import css from './card.module.scss';

const TextArea = ({
  border,
  id,
}) => (
  <div className={css.card} border={border} id={id}/>
);

export default TextArea;