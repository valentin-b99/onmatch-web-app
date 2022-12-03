import { useState, useEffect } from 'react';
import useTranslation from 'next-translate/useTranslation';

import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';
import QuestionCard from 'components/questionCard/questionCard';
import ApplicationCard from 'components/applicationCard/applicationCard';

import css from './offers.module.scss';

/**
 * Candidature page's component.
 *
 * @param {string} companyName - Define the name of the company of the job application.
 * @param {string} city - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} title - Define the name of the offer for which the user is applying.
 * @param {string} description - Define the description of the offer for which the user is applying.
 * @param {Object[]} skills - Define the skills image of the user.
 * @param {number} skill.id - Define skill's id for map display's key.
 * @param {string} skill.icon - Define the skill's icon.
 * @param {string} skill.title - Define the skill's title.
 * @param {string} skill.subtitle - Define details related to skill's mastery degree. (acquired or needed)
 * @param {Object[]} offers - Define the informations of the job offer.
 * @param {number} offer.id - Define a key id for each offer of the list.
 * @param {string} offer.logo - Define each offers' logo.
 * @param {string} offer.status - Define each offers' status (new, current, expired).
 * @param {string} offer.time - Define each offers' time since publication.
 * @param {string} offer.title - Define each offer' title.
 * @param {string} offer.route - Define each offers' link leading to more detailed display of it.
 * 
*/



const OffersPage = ({
  companyName,
  city,
  avatar,
  title,
  description,
  skills = [],
  contract= [],
  minPositionTakings,
  maxPositionTakings,
  educationRequired = [],
  experienceRequired = [],
  salary = [],
  applications = [],
  questions = [],
}) => {
  const { t } = useTranslation('offers');
  const [questionDisplay, setQuestionDisplay] = useState(false);
  
  const displayQuestions = () => {
    setQuestionDisplay(!questionDisplay);
  };
  
  // const displayQuestions = () => {

  //   /** TODO
  //    *  Upon clic on ApplicationCard
  //    *    display questionCards related to the user and the job-offer
  //    */
  //   setQuestionDisplayed(!questionDisplayed);
  // };
  
  // const playVideo = question => {
  //   /**
  //    * TODO
  //    * Si une réponse est liée (jobOfferAnswer) à la question (jobOfferQuestion)
  //    * Alors la lancer.
  //    * 
  //    * Nb:
  //    * url récupérée de l'app mobile :
  //    * `/recruiters/job-offers/questions/${question?.id}/answers`
  //    */
  // };

  return (
    <div className={css.card}>
      <div className={css.content}>
        <Card background="white" padding="28-28">
          <div className={css.profile}>
            <div className={css.avatarBorder}>
              <Avatar src={avatar} name={companyName} size="small" />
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
                ~35km
              </div>
            </div>
          </div>
          <div className={css.center}> 
            <div className={css.title}>
              <div className={css.name}>
                {title}
              </div>
              <div className={css.description}>
                {description}
              </div>
            </div>
            <div className={css.offers}>
              <div className={css.offer}>
                {contract 
                  && <div className={css.text}>
                    {t('contractType')}
                    {t('common:colonSpacing')}
                    <div className={css.select}>
                      {contract.name && t(contract.name)}
                    </div>
                  </div>
                }
                {minPositionTakings 
                  && <div className={css.text}>
                    {t('positionTaking')}
                    {t('common:colonSpacing')}
                    <div className={css.select}>
                      {maxPositionTakings 
                        ?                         t('common:from')
                        + t('common:spacing')
                        + t(minPositionTakings.name)
                        + t('common:spacing')
                        + t('common:to')
                        + t(maxPositionTakings.name)
                        :                         t(minPositionTakings.name)
                      }
                    </div>
                  </div>
                }
                {educationRequired 
                  && <div className={css.text}>
                    {t('education')}
                    {t('common:colonSpacing')}
                    <div className={css.select}>
                      {educationRequired}
                    </div>
                  </div>
                }
                {experienceRequired
                  && <div className={css.text}>
                    {t('experience')}
                    {t('common:colonSpacing')}
                    <div className={css.select}>
                      {experienceRequired}
                    </div>
                  </div>
                }
                {salary.in 
                  && <div className={css.text}>
                    {t('salary')}
                    {t('common:colonSpacing')}
                    <div className={css.select}>
                      {(salary.max && salary.min != salary.max) 
                        ? t('common:from')
                        + t('common:spacing')
                        + salary.min
                        + t('common:euro')
                        + t('common:spacing')
                        + t('common:to')
                        + salary.max
                        + t('common:euro') 
                        : t(salary.min)
                        + t('common:euro') 
                      }
                    </div>
                  </div>
                }
              </div>
            </div>
            <div className={css.applications}>
              {applications && applications.map(profile => (
                <div className={css.profile} key={profile.id}>
                  <ApplicationCard 
                    {...profile.user} 
                    status={profile.status} 
                    handleOnClick={displayQuestions}
                  />
                </div>
              ))}
            </div>
            {questions && questionDisplay 
                    && <div className={css.questions}>
                      {questions.map(question => (
                        <div className={css.questionCard} key={question.id}>
                          <QuestionCard id={question.id}>
                            {question.text}
                          </QuestionCard>
                        </div>
                      ))}
                    </div>
            }

          </div>
          <div className={css.bottom}>
            <div className={css.skillText}>
              {t('skillText')}
            </div>
            <div className={css.skills}>
              {skills && skills.slice(0, 6).map(skill => (
                <SkillCard 
                  key={skill.id} 
                  img={skill.skill.icon.url} 
                  size="large" 
                  className={css.skill} 
                  title={skill.skill.name} 
                  subtitle={skill.skillLevel} />
              ))}
              {skills && skills.length > 12 
                && <SkillCard 
                  content={`+${skills.length - 12}`} 
                  size="small" 
                  className={css.skill}
                />
              }
              {skills && skills.length === 0 
                && <span className={css.empty}>
                  {t('noSkill')}
                </span>
              }
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OffersPage;
