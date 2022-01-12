import css from './OnMatchSubcriptionCard.module.scss';
import Card from '../card/card';

/**
 * OnMatchSubcriptionCard component. This component is the card leading to subscription process.
 *
 * @param {string} border - Define the color of border and of formule's text.
 * @param {string} shadow - Define the shadow of the card (light or strong)
 * @param {string} background - Define the background of the card (white or greyLight)
 * @param {string} padding - Define the padding of the card (9-12 or 12-14 or 15-20 or 28-28)
 * @param {string} formule - Define the formule of the subscription (Standard/Blue/Diamant)
 * @param {object} children - Define the component to render in the card
*/

const OnMatchSubcriptionCard = ({
  border,
  shadow = 'light',
  background = 'white',
  padding = '15-20',
  formule,
  children,
}) => (
  <Card 
    border={border}
    shadow={shadow}
    background={background}
    padding={padding}
  >
    <div className={css.title}>
      <span className={`${css.title} ${css.onMatch}`}>
        OnMatch&nbsp;
        <span className={`${css.title} ${css[`${border}`]}`}>
          {formule}
        </span>
      </span>
      <div className={css.body}>  
        {children}
      </div> 
    </div>
  </Card>
);

export default OnMatchSubcriptionCard;
