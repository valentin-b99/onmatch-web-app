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
 * @param {string} companyName - Define the name of the company of the job application.
 * @param {string} city - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} status - Define the status of the job application ('New' / 'Current' / 'Expired')
 * @param {string} title - Define the offer title the user postulate for.
 * @param {string} description - Define the description of the offer for which the user is applying for.
 * @param {string[Object]} skills - Define skills information (id, icon, title).
 * @param {string[Object]} details - Define the informations of the job offer (id, text, label).
 * @param {string[Object]} questions - Define the informations of the job offer (id, text).
 * 
*/
const Applications = ({
  companyName,
  city,
  avatar,
  title,
  description,
  details = [],
  skills = [],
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
          <div className={css.avatarBorder}>
            <Avatar src={avatar} name={companyName} size="medium" />
          </div>
          <div className={css.text}>
            <div className={css.name}>
              {companyName}
            </div>
            <div className={css.localisation}>
              {city}
              <br />
              <i className="omi-map-point" />
              {' ~35 km'} 
            </div>
          </div>
        </div>
        <div className={css.center}> 
          <div className={css.title}>
            {title}
            <div className={css.description}>
              {description}
            </div>
          </div>
          {details && (
            <div className={css.offers}>
              {details.map(offer =>
                <table key={offer.id}>
                  <tr>
                    <th>
                      {offer.text}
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
            Compétence requises
          </div>
          <div className={css.skills}>
            {skills.slice(0, 6).map(skill => (
              <SkillCard
                key={skill.id}
                img={skill.icon}
                size="large"
                className={css.skill}
                title={skill.title}
                subtitle={skill.subtitle}
              />
            ))}
            {skills.length > 6 && <SkillCard content={`+${skills.length - 6}`} size="small" className={css.skill} />}
            {skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
          </div>
        </div>
        <div className={css.question}>
          <div className={css.questionText}>
            Pré-entretien:
          </div>
          <div className={css.questionCards}>
            {questions.map(question => (
              <div className={css.questionCard} key={question.id}>
                <QuestionCard id={question.id}>
                  {question.text}
                </QuestionCard>
              </div>
            ))}
            {questions.length === 0 && <span className={css.empty}>Aucune question</span>}
          </div>
        </div>
      </Card>
    </div>
  </div>
);

export default Applications;
