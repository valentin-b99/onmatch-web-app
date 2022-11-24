import css from './card.module.scss';
import { stringCapitalize } from 'utils/formatTools';

/**
 * Card component. This component is custom card.
 *
 * @param {string} border - Define the color of border.
 * @param {string} shadow - Define the shadow of the card (lighter or light or strong)
 * @param {string} background - Define the background of the card (white or greyLight)
 * @param {string} backgroundHover - Define the background of the card when it's hovered (greyExtraLight)
 * @param {string} padding - Define the padding of the card (0 or 9-12 or 12-14 or 15-20 or 28-20 or 28-28)
 * @param {object} children - Define the component to render in the card
 * @param {string} className - Define the additional classNames on the card
 * @param {string} cursor - Define the cursor style on the card
*/
const Card = ({
  user,
  border,
  shadow = 'light',
  background = 'white',
  backgroundHover,
  padding = '9-12',
  cursor,
  children,
  className = '',
}) => (
  <div
    className={`${
      css.card
    } ${
      border ? `${css.border} ${css[border]}` : ''
    } ${
      css[`bg${stringCapitalize(background)}`]
    } ${
      backgroundHover ? css[`bg${stringCapitalize(backgroundHover)}`] : ''
    } ${
      css[`padding-${padding}`]
    } ${
      css[`shadow${stringCapitalize(shadow)}`]
    } ${
      className
    }`}
    style={{ cursor }}
  >
    {children}
  </div>
);

export default Card;
