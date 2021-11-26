import css from './OnMatchSubcriptionCard.module.scss';
import Card from '../card/card';

const OnMatchSubcriptionCard = ({
  border,
  color,
  children,
}) => (
  <Card border={border}>
    {children}
  </Card>
);

const Title = ({
  children,
  color,
}) => (
    <div className={css[`title-${color ?? 'default'}`]}> 
      <div className={css.onMatch}>
        OnMatch&nbsp;
      </div> 
      {children}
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

/*
const OnMatchSubcriptionCard = ({
  border,
  color,
  children,
}) => (
  <Card border={border}>
    <div className={css.title}>
      {children}
    </div>
  </Card>
);

const Title = ({
  children,
}) => (
  <div className={css.title}> 
    <h1>OnMatch</h1> 
    {children}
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
OnMatchSubcriptionCard.Text = Body;

export default OnMatchSubcriptionCard;
*/



/*
  children.array.forEach(element => {
    if (children.type === Title) {
      return _title = chidlren
    }

    if (children.type === Body) {
      return _body = chidlren
    }
  })
  */

/*<Card border={border}>
    <div className={css.title}>
      {children}
    </div>
    <div className={css.subtitle}>
      {children}
    </div>
  </Card>*/

/*  <Card border={border}>
    <div className={css.title}>
        OnMatch
        <div className={css.titleLight} style={{ color : `${ color }` }}> 
          Standard
        </div>
    </div>
    <div className={css.subtitle}>
      1 semaine d’accés à notre CVTchèque !
    </div>
  </Card>
  */