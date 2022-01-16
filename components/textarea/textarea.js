import { stringCapitalize } from 'utils/formatTools';
import css from './textarea.module.scss';

/**
 * TextArea component. This component is custom textArea.
 *
 * @param {string} color - Define the color of component (text and line).
 * @param {string} label - Define the label's text.
*/
const Textarea = ({
  id,
  label,
  color = 'black',
}) => (
    <div className={css.textArea}>
      <input id={id} className={`${css.input} ${css[`color${stringCapitalize(color)}`]}`} type="text" placeholder=" " />
      <label htmlFor={id} className={`${css.label} ${css[`color${stringCapitalize(color)}`]}`}>
        {label}
      </label>
    </div>
  );

export default Textarea;
