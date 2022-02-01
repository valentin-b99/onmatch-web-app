import css from './input.module.scss';
import { stringCapitalize } from 'utils/formatTools';

/**
 * Input component. This component is for text input.
 *
 * @param {string} label - Define the label's text.
 * @param {string} color - Define the color of component (text and line).
 * @param {string} type - Define the type of input (default / square / round)
*/

const Input = ({
  id,
  label,
  color = 'black',
  type = 'default',
}) => (
    <>
      <div
        className={`
          ${css.wrapper}        
          ${css[`color${stringCapitalize(color)}`]}
      `}
      >
        <input
          id={id}
          className={`
          ${css.input}
          ${css[`type${stringCapitalize(type)}`]}
          ${css[`color${stringCapitalize(color)}`]}
        `}
          placeholder=" "
          type="text"
        />
        <label
          htmlFor={id}
          className={`
          ${css.label}
          ${css[`color${stringCapitalize(color)}`]}
        `}
        >
          {label}
        </label>
      </div>

    </>
  );

export default Input;
