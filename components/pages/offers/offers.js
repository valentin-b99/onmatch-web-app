import { useState, useEffect } from 'react';
import useTranslation from 'next-translate/useTranslation';
import { toast } from 'react-toastify';
import { strapi } from 'redux/DataFetcher';

import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';
import QuestionCard from 'components/questionCard/questionCard';
import ApplicationCard from 'components/applicationCard/applicationCard';

import css from './offers.module.scss';

import { getFileUrl } from 'utils/getFiles';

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
  contracts = [],
  minPositionTakings,
  maxPositionTakings,
  educationRequired = [],
  experienceRequired = [],
  salary = [],
  applications = [],
  questions = [],
}) => {
  const { t } = useTranslation('offers');

  const [applicationIdSelected, setApplicationIdSelected] = useState();
  const [questionIdSelected, setQuestionIdSelected] = useState();
  const [answer, setAnswer] = useState(null);
  
  const handleQuestionClick = e => setQuestionIdSelected(e.currentTarget.id);

  useEffect(async () => {
    if(applicationIdSelected && questionIdSelected) { 
      try {
        setAnswer(null);
        const jobOfferAnswer = await strapi.find(
          `job-seekers/applications/${applicationIdSelected}/questions/${questionIdSelected}/answers`
        );
        
        if (jobOfferAnswer.length) {
          setAnswer(jobOfferAnswer[jobOfferAnswer.length - 1].video.url);
        }
      } catch(event) { toast.error('Oops ! Invalid token...') }
    }
  }, [applicationIdSelected, questionIdSelected]);

  return (
    <div className={css.card}>
      <div className={css.content}>
        <Card background="white" padding="28-28">
          <div className={css.profile}>
            <div className={css.avatarBorder}>
              <Avatar src={getFileUrl(avatar, 'avatar')} name={companyName} size="small" />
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
                <div className={css.text}>
                  {t('contractType')}
                  {t('common:colonSpacing')}
                  <div className={css.select}>
                    {contracts && contracts.map((contract, index) =>
                      index === contracts.length - 1 ? t(contract.name) : `${t(contract.name)}, `)}
                  </div>
                </div>
                {minPositionTakings
                  && <div className={css.text}>
                    {t('positionTaking')}
                    {t('common:colonSpacing')}
                    <div className={css.select}>
                      {maxPositionTakings
                        ? t('common:from')
                        + t('common:spacing')
                        + t(minPositionTakings.name)
                        + t('common:spacing')
                        + t('common:to')
                        + t(maxPositionTakings.name)
                        : t(minPositionTakings.name)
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
                {salary?.in
                  && <div className={css.text}>
                    {t('salary')}
                    {t('common:colonSpacing')}
                    <div className={css.select}>
                      {(salary.max && salary.min !== salary.max)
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
                <div className={css.profile} 
                  key={profile.id} 
                  id={profile.id}  
                  onClick={e => setApplicationIdSelected(e.currentTarget.id)} 
                  aria-hidden="true">
                  <ApplicationCard {...profile.user} status={profile.status}/>
                </div>
              ))}
            </div>
            {questions
              && <div className={css.questions}>
                {questions.map(question => (
                  <div className={css.questionCard} 
                    key={question.id} 
                    id={question.id}
                    onClick={handleQuestionClick} 
                    aria-hidden="true">
                    <QuestionCard id={question.id}>
                      {question.text}
                    </QuestionCard>
                  </div>
                ))}
              </div>
            }
            {answer
              && <Card className={css.answer}>
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <video controls width="100%">
                  <source src={answer} type="video/mp4"/>
                </video>
              </Card>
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
                  subtitle={skill.skillLevel.name}
                />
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
