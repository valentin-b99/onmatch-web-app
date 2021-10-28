/* eslint-disable no-console */
import css from './textarea.module.scss';

const TextArea = ({
  placeholder,
  title,
}) => (
  <div>
    <textarea className={css.textarea}
      placeholder={placeholder}
      title={title} 
    />
    <textunderline className={css.textunderline}/>
  </div>
);


export default TextArea;
