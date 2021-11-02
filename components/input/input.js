/* eslint-disable jsx-a11y/label-has-associated-control */
import css from './input.module.scss';

const Input = ({
  label,
  title,
  type,
  id,
}) => (
  (type === 'light') ? <div>
    <textarea className={css.lightTextArea} placeholder=" " title={title} id={id} />
    <label className={css.lightTextLabel}>
      {label}
    </label>
    <textunderline className={css.lightTextUnderline}/>
  </div> 
  
  : (type === 'round') ? <div>
    <textarea className={css.roundTextZone} placeholder={label} title={title} id={id} />
  </div>

  : <div>
    <textarea className={css.textarea} placeholder=" " title={title} id={id} />
    <label className={css.textLabel}>
      {label}
    </label>
    <textunderline className={css.textUnderline}/>
  </div>
);

export default Input;
