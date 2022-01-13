import Textarea from 'components/textarea/textarea';
import css from './input.module.scss';

/**
 * Input component. This component is for text input.
 *
 * @param {string} color - Define the color of component (text and line).
 * @param {string} label - Define the label's text.
 * @param {string} type - Define the type of input (default / square / round)
*/

const Input = ({
  color = 'black',
  label,
  type,
}) => (
  (type === 'round') ? <div
    className={css.roundedTextarea}>
    <input
      className={css.roundedInput}
      type="text"
      placeholder={label}/>
  </div>

    : (type === 'square') ? <div
      className={css.squaredTextarea}>
      <input
        className={css.squaredInput}
        type="text"
        placeholder={label}/>
    </div>

      : <Textarea
        label={label}
        color={color}
      />
);

export default Input;
