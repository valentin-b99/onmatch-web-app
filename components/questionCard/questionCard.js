/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react/button-has-type */

/**
 * QuestionCard component. This component is custom Question card.
 *  
 * @param {string} id - Define the question number.
 * @param {string} border - Define the color of border.
 * @param {string} shadow - Define the shadow of the card (light or strong)
 * @param {string} background - Define the background of the card (white or greyLight)
 * @param {string} padding - Define the padding of the card (9-12 or 12-14 or 15-20 or 28-28 or 28-20)
 * @param {object} children - Define the component to render in the card
*/

import css from './questionCard.module.scss';
import Card from '../card/card';

const QuestionCard = ({
  id = '1',
  border,
  shadow,
  background = 'white',
  padding = '28-20',
  children,
}) => ( 
    <Card 
      border={border}
      shadow={shadow}
      background={background}
      padding={padding}
    >
      <div className={css.questionCard}>
        <div className={css.text}>
          <div className={css.title}>
            Question&nbsp; 
            {id}
            :
          </div>
          <div className={css.question}>
            {children}
          </div>
        </div>
        <i className="omi-play" />
      </div>
    </Card>
);

export default QuestionCard;
