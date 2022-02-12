import { stringCapitalize } from 'utils/formatTools';
import css from './textarea.module.scss';

/**
 * TextArea component. This component is custom textArea.
 *
 * @param {string} color - Define the color of component (text and line).
 * @param {string} placeholder - Define the text show inside the textArea.
*/

const handleAutoResize = onChange => e => {
  e.target.style.height = '0px';
  e.target.style.height = `${e.target.scrollHeight}px`;

  if (onChange) onchange(e);
};

const Textarea = ({
  id,
  autoresize,
  onChange,
  placeholder = ' ',
  color = 'black',
  shape = 'default',
}) => (
    <div className={css.textArea}>
      <textarea
        id={id}
        className={`${css.input} ${css[`color${stringCapitalize(color)}`]} ${css[`shape${stringCapitalize(shape)}`]}`}
        placeholder={placeholder}
        onChange={autoresize ? handleAutoResize(onChange) : onChange}
      />
    </div>
  );

export default Textarea;
