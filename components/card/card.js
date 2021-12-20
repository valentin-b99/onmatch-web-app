import { Component } from 'react';
import css from './card.module.scss';

/**
 * Card component. This component is custom card.
 *
 * @param {string} border - Define the color of border.
 * @param {object} children - Define the component to render in the card
*/

const Card = ({
  border,
  children,
}) => (
  <div className={`${css.card} ${border ? `${css.border} ${css[`${border}`]}` : ''}`}>
    {children}
  </div>
);

export default Card;