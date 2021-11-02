/* eslint-disable jsx-a11y/label-has-associated-control */
import css from './textarea.module.scss';

const TextArea = ({
  title,
  label,
  id,
}) => (
  <div>
    <textarea className={css.textArea}
      placeholder=""
      title={title} 
      id={id}
    />
    <label className={css.textLabel}>
      {label}
    </label>
    <textunderline className={css.textUnderline}/>
  </div>
);

export default TextArea;
