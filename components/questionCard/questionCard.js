import Link from 'next/link';
import Card from 'components/card/card';
import css from './questionCard.module.scss';

const LinkWrapper = ({ link, children }) => (
  <>
    {link ? (
      <Link href={link}>
        <a>
          {children}
        </a>
      </Link>
    ) : children}
  </>
);

/**
 * QuestionCard component. This component is custom Question card.
 *
 * @param {string} id - Define the question number.
 * @param {object} children - Define the component to render in the card
*/
const QuestionCard = ({ id, children, link }) => (
  <LinkWrapper link={link}>
    <Card shadow="lighter" padding="28-20" cursor="pointer" backgroundHover="GreyExtraLightHoverDarken">
      <div className={css.questionCard}>
        <div className={css.text}>
          <div className={css.title}>
            {`Question ${id}:`}
          </div>
          <div className={css.question}>
            {children}
          </div>
        </div>
        <i className={`omi-play ${css.icon}`} />
      </div>
    </Card>
  </LinkWrapper>
);

export default QuestionCard;
