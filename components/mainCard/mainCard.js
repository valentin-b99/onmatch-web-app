import { animated } from '@react-spring/web';

import Label from 'components/label/label';
import Button from 'components/button/button';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';

import css from './mainCard.module.scss';
import { reactRouterV3Instrumentation } from '@sentry/react';

/**
 * MainCard component.
 *
 * @param {string} firstName - Define the first name of the user.
 * @param {string} lastName - Define the last name of the user.
 * @param {string} companyName - Define the name of the company if isRecruiter is true.
 * @param {string} avatar - Define the link of the image of the user avatar / company logo.
 * @param {string} city - Define the location of the user / company.
 * @param {string} title - Define the title to show on card.
 * @param {string} description - Define the description to show on card.
 * @param {string} buttonRoute - Define link which button redirect on click.
 * @param {string} className - Define the additional classNames on the card
 * @param {Object[]} details - Define informations details on job displayed as label. 
 * @param {number} detail.id - Define detail's id for map display's key.
 * @param {string} detail.text - Define information's context.
 * @param {string} detail.label - Define information displayed as label.
 * @param {Object[]} skills - Define the skills' image.
 * @param {number} skill.id - Define skill's id for map display's key.
 * @param {string} skill.icon - Define the skill's icon.
 * @param {string} skill.title - Define the skill's title.
 * @param {string} skill.subtitle - Define details related to skill's mastery degree. (acquired or needed)
 * @param {boolean} isRecruiter - Define the mainCard content (offer's informations) else it is job Seeker.
 *
*/

const MainCard = ({
   userInformation = [],
  // lastName,
  // companyName,
  // avatar,
  // city,
  // title,
  // description,
  // details = [],
  // skills = [],
  // buttonRoute,
  // isRecruiter = false,
  // className = '',
  // likeOpacity,
  // dislikeOpacity,
  // superlikeOpacity,
}) => {
return (
  <div className={css.wrapper}>
    <Card padding="0-0" shadow="lighter" className={`${css.card} ${className}`}>
      {!!likeOpacity && !!dislikeOpacity && !!superlikeOpacity && (
        <div>
          <animated.div className={css.icon} style={{ opacity: likeOpacity, left: 20 }}>
            <i className="omi-thumb-up textGreen" />
          </animated.div>
          <animated.div
            className={css.icon}
            style={{ opacity: dislikeOpacity, transform: 'rotateZ(180deg)', right: 20 }}
          >
            <i className="omi-thumb-up textRed" />
          </animated.div>
          <animated.div
            className={css.icon}
            style={{ opacity: superlikeOpacity, top: 'unset', bottom: 20, left: '50%', transform: 'translateX(-50%)' }}
          >
            <i className="omi-star textBlueLight" />
          </animated.div>
        </div>
      )}
      <div className={css.profile}>
        <div className={!isRecruiter ? css.avatarBorder : ''}>
          <Avatar src={avatar} name={!isRecruiter ? companyName : `${userInformation.firstName} ${lastName}`} size="medium" />
        </div>
        <div className={css.text}>
          <div className={css.name}>
            {!isRecruiter ? companyName : `${firstName} ${lastName}`}
          </div>
          <div className={css.localisation}>
            {city}
            <br />
            <i className="omi-map-point" />
            &nbsp;
            ~35 km
          </div>
        </div>
      </div>
      <div className={css.info}>
        <div className={css.title}>
          {title}
        </div>
        <div className={css.description}>
          {description}
        </div>
        {details.map(detail =>
          <div className={css.detail} key={detail.id}>
            <div className={css.text}>
              {detail.text}
              &nbsp;:&nbsp;
            </div>
            <Label label={detail.label} small />
          </div>
        )}
      </div>
      <div className={css.bottom}>
        <div className={css.skillText}>
          {!isRecruiter ? 'Compétence requises' : `Les compétences de ${firstName} ${lastName}`}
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
        <div className={css.button}>
          <Button size="small" background="blue" route={buttonRoute}>
            {!isRecruiter ? 'En savoir plus' : 'Voir le CV'}
          </Button>
        </div>
      </div>
    </Card>
  </div>
);
          }
export default MainCard;
