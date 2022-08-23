import { useSprings, animated, to as interpolate } from '@react-spring/web';

import Label from 'components/label/label';
import Button from 'components/button/button';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';

import css from './mainCard.module.scss';


/**
 * MainCard component.
 *
 * @param {string} firstName - Define the first name of the user.
 * @param {string} lastName - Define the last name of the user.
 * @param {string} companyName - Define the name of the company if isRecruiter is true.
 * @param {string} avatar - Define the link of the image of the user avatar / company logo.
 * @param {string} city - Define the location of the user / company.
 * @param {string} profession - Define the current occupation of the job seeker.
 * @param {string} profession - Define the user's profession.
 * @param {string} buttonRoute - Define link which button redirect on click.
 * @param {string} className - Define the additional classNames on the card
 * @param {Object[]} skills - Define the skills image of the user.
 * @param {boolean} isRecruiter - Define the mainCard content (offer's informations) else it is job Seeker.
 *
 * TODO update doc
*/
const MainCard = ({
  firstName,
  lastName,
  companyName,
  avatar,
  city,
  title,
  description,
  details = [],
  skills = [],
  buttonRoute,
  isRecruiter = false,
  className = '',
  likeOpacity,
  dislikeOpacity,
  superlikeOpacity,
}) => (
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
          <Avatar src={avatar} name={!isRecruiter ? companyName : `${firstName} ${lastName}`} size="medium" />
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

export default MainCard;
