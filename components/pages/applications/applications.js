import useTranslation from 'next-translate/useTranslation';

import QuestionCard from 'components/questionCard/questionCard';
import SkillCard from 'components/skillCard/skillCard';
import Avatar from 'components/avatar/avatar';
import Label from 'components/label/label';
import Card from 'components/card/card';

import css from './applications.module.scss';

import { stringCapitalize } from 'utils/formatTools';
import { getFileUrl } from 'utils/getFiles';

/**
 * Application page's component.
 *
 * @param {string} companyName - Define the name of the company of the job application.
 * @param {string} city - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} status - Define the status of the job application ('New' / 'Current' / 'Expired')
 * @param {string} title - Define the offer title the user postulate for.
 * @param {string} description - Define the description of the offer for which the user is applying for.
 * @param {Object[]} details - Define the informations of the job offer (id, text, label).
 * @param {number} detail.id - Define information id for mapping on display.
 * @param {string} detail.text - Define information's context.
 * @param {string} detail.label - Define informations displayed as label.
 * @param {Object[]} skills - Define skills information (id, icon, title).
 * @param {string} skill.icon - Define the skill icon.
 * @param {string} skill.title - Define the skill title.
 * @param {string} skill.subtitle - Define details related to job-seeker's skill mastery degree.
 * @param {Object[]} questions - Define the informations of the job offer (id, text).
 * @param {number} question.id - Define question id for indexing, map on display and define question title content.
 * @param {string} question.text - Define question preview text's content.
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
}) => {
  const { t } = useTranslation('applications');

  return (
    <div className={css.card}>
      <div className={css.content}>
        <Card background="greyExtraLight" padding="28-28">
          <div className={css.status}>
            <div className={css[`status${stringCapitalize(status)}`]}>
              {t(`status${stringCapitalize(status)}`)}
            </div>
          </div>
          <div className={css.profile}>
            <div className={css.avatarBorder}>
              <Avatar src={getFileUrl(avatar, 'avatar')} name={companyName} size="medium" />
            </div>
            <div className={css.text}>
              <div className={css.name}>
                {companyName}
              </div>
              <div className={css.localisation}>
                {city}
                <br />
                <i className="omi-map-point" />
                {t('common:spacing')}
                ~35
                {t('common:distanceUnit')}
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
                        {t('common:colonSpacing')}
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
              {t('skillText')}
            </div>
            <div className={css.skills}>
              {skills.slice(0, 4).map(skill => (
                <SkillCard
                  key={skill.id}
                  img={skill.icon}
                  size="large"
                  className={css.skill}
                  title={skill.title}
                  subtitle={skill.subtitle}
                />
              ))}
              {skills.length > 4 && <SkillCard content={`+${skills.length - 4}`} className={css.skill} />}
              {skills.length === 0 && <span className={css.empty}>{t('noSkill')}</span>}
            </div>
          </div>
          <div className={css.question}>
            <div className={css.questionText}>
              {t('questionText')}
            </div>
            <div className={css.questionCards}>
              {questions.map(question => (
                <div className={css.questionCard} key={question.id}>
                  <QuestionCard id={question.id}>
                    {question.text}
                  </QuestionCard>
                </div>
              ))}
              {questions.length === 0 && <span className={css.empty}>{t('noQuestions')}</span>}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Applications;
