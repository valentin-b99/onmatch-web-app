import { stringCapitalize } from 'utils/formatTools';
import css from './textarea.module.scss';

/**
 * TextArea component. This component is custom textArea.
 *
 * @param {string} color - Define the color of component (text and line).
 * @param {string} placeholder - Define the text show inside the textArea.
*/

const Textarea = ({
  id,
  placeholder = ' ',
  color = 'black',
  shape = 'default',
}) => (
  <div className={css.textArea}>
    <textArea
      id={id}
      className={`${css.input} ${css[`color${stringCapitalize(color)}`]} ${css[`shape${stringCapitalize(shape)}`]}`}
      placeholder={placeholder}
    />
  </div>
);

export default Textarea;
