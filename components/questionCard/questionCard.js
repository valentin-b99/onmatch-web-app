import Card from 'components/card/card';
import css from './questionCard.module.scss';

/**
 * QuestionCard component. This component is custom Question card.
 *
 * @param {string} id - Define the question number.
 * @param {object} children - Define the component to render in the card
*/
const QuestionCard = ({ id, children }) => (
  <Card shadow="lighter" padding="28-20" cursor="pointer">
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
      <i className={`omi-play ${css.icon}`} />
    </div>
  </Card>
);

export default QuestionCard;
