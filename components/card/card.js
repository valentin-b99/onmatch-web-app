import css from './card.module.scss';
import { stringCapitalize } from 'utils/formatTools';

/**
 * Card component. This component is custom card.
 *
 * @param {string} border - Define the color of border.
 * @param {string} shadow - Define the shadow of the card (light or strong)
 * @param {string} background - Define the background of the card (white or greyLight)
 * @param {string} padding - Define the padding of the card (9-12 or 12-14 or 15-20 or 28-28)
 * @param {object} children - Define the component to render in the card
*/

const Card = ({
  border,
  shadow = 'light',
  background = 'white',
  padding = '9-12',
  children,
}) => (
  <div
    className={`${
      css.card
    } ${
      border ? `${css.border} ${css[border]}` : ''
    } ${
      css[`bg${stringCapitalize(background)}`]
    } ${
      css[`padding-${padding}`]
    } ${
      css[`shadow${stringCapitalize(shadow)}`]
    }`}
  >
    {children}
  </div>
);

export default Card;
