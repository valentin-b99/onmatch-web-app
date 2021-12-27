import css from './textarea.module.scss';

/**
 * TextArea component. This component is custom textArea.
 *
 * @param {string} color - Define the color of component (text and line).
 * @param {string} label - Define the label's text.
*/


const Textarea = ({
  label,
  color = 'black',
}) => (
  // eslint-disable-next-line jsx-a11y/label-has-associated-control
  <label className={`${css.textArea} ${css[`${color}`]}`}>
    <input className={`${css.input} ${css[`${color}`]}`} type="text" placeholder=""/>
    <span className={css.label}>
      {label}
    </span>
  </label>
);

export default Textarea;
