/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react/button-has-type */
import css from './questionCard.module.scss';
import LayoutCard from '../card/card';

const QuestionCard = ({
  id,
  border,
}) => (
  <>  
    <LayoutCard id={id} border={border}/>
    <div className={css.question}>
      Question 1:
    </div>
    <div className={css.subtitle}>
      Présentez-vous brièvement.
    </div>
    <div>
      <button className={css.button}>
        <img src="./../../imgs/questionCard/launchButton.png" alt="next button" />
      </button>
    </div>
  </>
);

export default QuestionCard;