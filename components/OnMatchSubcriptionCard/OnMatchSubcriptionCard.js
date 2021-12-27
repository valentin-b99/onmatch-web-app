import css from './OnMatchSubcriptionCard.module.scss';
import Card from '../card/card';

/**
 * OnMatchSubcriptionCard component. This component is the card leading to subscription process.
 *
 * @param {string} border - Define the color of border.
 * @param {string} color - Define the color of the title.
 * @param {string} shadow - Define the shadow of the card (light or strong)
 * @param {string} background - Define the background of the card (white or greyLight)
 * @param {string} padding - Define the padding of the card (9-12 or 12-14 or 15-20 or 28-28)
 * @param {object} children - Define the component to render in the card
*/


const OnMatchSubcriptionCard = ({
  border,
  shadow,
  background,
  padding,
  children,
}) => (
  <Card 
    border={border}
    shadow={shadow}
    background={background}
    padding={padding}
  >
    {children}
  </Card>
);

const Title = ({
  children,
  color = 'black',
}) => (
  <div className={css.title}>
    <span className={`${css.title} ${css.onMatch}`}>
      OnMatch&nbsp;
    </span>
    <span className={`${css.title} ${css[`${color}`]}`}>
      {children}
    </span>
  </div>
);

const Body = ({
  children,
}) => (
  <div className={css.body}>  
    {children}
  </div> 
);

OnMatchSubcriptionCard.Title = Title;
OnMatchSubcriptionCard.Body = Body;

export default OnMatchSubcriptionCard;
