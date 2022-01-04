import css from './button.module.scss';
import { stringCapitalize } from 'utils/formatTools';
import { none } from 'ramda';

/**
 * Button component. This component is custom button.
 *
 * @param {string} border - Define the color of border.
 * @param {string} img - Define the icon of button with a link
 * @param {string} shadow - Define the shadow of the card. (light or strong)
 * @param {string} background - Define the background of the button. (white if a small icon) 
 * @param {string} padding - Define the padding of the button, for later use. (13-30 by default)
 * @param {string} color - Define the text color of the button.
 * @param {bool} small - Put the button in a smaller shape.
 * @param {object} children - Define the component put inside the button (text / icon+text)
 * 
 * TODO:
 * - icon + text (children)
*/

const Button = ({
  border,
  img,
  shadow = 'light',
  background = 'light',
  padding = '13-30',
  color = 'white',
  small = false,
  children,
}) => (
    <button
      type="button"
      className={`${
        css.button 
      } ${
        children ? '' : css.icon 
      } ${
        small ? css.small : ''
      } ${
        small && img ? background = 'white' : '' 
      } ${
        border ? `${css.border} ${css[border]}` : '' 
      } ${
        css[`bg${stringCapitalize(background)}`]
      } ${
        css[`padding-${padding}`]
      } ${
        css[`color-${stringCapitalize(color)}`]
      } ${
        css[`shadow${stringCapitalize(shadow)}`]
      }`}
      style={{backgroundImage: `url(${img})`}}
    >
      {children}
    </button>
);

export default Button;
