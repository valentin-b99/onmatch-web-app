import css from './applications.module.scss';

import QuestionCard from 'components/questionCard/questionCard';
import SkillCard from 'components/skillCard/skillCard';
import Avatar from 'components/avatar/avatar';
import Label from 'components/label/label';
import Card from 'components/card/card';
import { stringCapitalize } from 'utils/formatTools';

/**
 * Candidature page's component.
 *
 * @param {string} name - Define the name of the company of the job application.
 * @param {string} localisation - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} status - Define the status of the job application
 * @param {string} offerTitle - Define the offer title the user postulate for.
 * @param {string} offerDesc - Define the description of the offer for which the user is applying for.
 * @param {string} skillsText - Define the text above the skills.
 * @param {string[][]} skills - Define skills information ([img],[title],[subtitle]).
 * @param {string[]} offers - Define the informations of the job offer.
 * @param {boolean} avatarBorder - Define the blue border on avatar (no-border/border).
 * @param {int} distance - Define the distance from the user/company (in km)
 * 
*/
const Applications = ({
  name,
  localisation,
  distance,
  avatar,
  avatarBorder = true,
  skillsText,
  skills = [],
  offerTitle,
  offerDesc,
  offers = [],
  questions = [],
  status = 'new',
}) => (
  <div className={css.card}>
    <div className={css.content}>
      <Card background="greyExtraLight" padding="28-28">
        <div className={css.status}>
          <div className={css[`status${stringCapitalize(status)}`]}>
            {stringCapitalize(status) === 'New' && 'Candidature en attente'}
            {stringCapitalize(status) === 'Current' && 'Pré-entretien visionné'}
            {stringCapitalize(status) === 'Expired' && 'Candidature refusée'}
          </div>
        </div>
        <div className={css.profile}>
          <div className={`${avatarBorder ? css.avatarBorder : ''}`}>
            <Avatar src={avatar} name={name} size="medium" />
          </div>
          <div className={css.text}>
            <div className={css.name}>
              {name}
            </div>
            <div className={css.localisation}>
              {localisation}
              <br />
              <i className="omi-map-point" />
              &nbsp;
              ~
              {distance}
              &nbsp;
              km
            </div>
          </div>
        </div>
        <div className={css.center}> 
          {offerTitle && (
            <div className={css.title}>
              {offerTitle}
              <div className={css.description}>
                {offerDesc}
              </div>
            </div>
          )}
          {offers && (
            <div className={css.offers}>
              {offers.map(offer =>
                <table key={offer.id}>
                  <tr>
                    <th>
                      {offer.title}
                      :&nbsp;
                    </th>
                    <th><Label label={offer.label} small /></th>
                  </tr>
                </table>
              )}
            </div>
          )}
        </div>
        <div className={css.bottom}>
          <div className={css.skillText}>
            {skillsText}
          </div>
          <div className={css.skills}>
            {skills.slice(0, 4).map(skill => (
              <SkillCard 
                key={skill.id} 
                img={skill.img} 
                size="large" 
                className={css.skill} 
                title={skill.title} 
                subtitle={skill.subtitle} />
            ))}
            {skills.length > 4 && <SkillCard content={`+${skills.length - 4}`} size="large" className={css.skill} />}
            {skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
          </div>
        </div>
        <div className={css.question}>
          <div className={css.questionText}>
            Pré-entretien:
          </div>
          <div className={css.questionCards}>
            {questions.slice(0, 3).map(question => (
              <div className={css.questionCard} key={question.id}>
                <QuestionCard id={question.id}>
                  {question.text}
                </QuestionCard>
              </div>
            ))}
            {questions.length > 3 && ( 
              <div className={css.questionLabel}>
                <Label label={`+${questions.length - 4}`}/>
              </div>
            )}
            {questions.length === 0 && <span className={css.empty}>Aucune question</span>}
          </div>
        </div>
      </Card>
    </div>
  </div>
);

export default Applications;
