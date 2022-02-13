import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';
import Button from 'components/button/button';
import css from './mainCard.module.scss';

/**
 * MainCard component.
 *
 * @param {string} name - Define the name of the user.
 * @param {string} localisation - Define the localisation of the user.
 * @param {string} avatar - Define the link of the image of the user avatar.
 * @param {Array} skills - Define the skills image of the user.
 * @param {string} skillsText - Define the text above the skills.
 * @param {string} buttonText - Define the text of the button at the bottom of the maincard.
 * 
 * TODO :
 *  - Géolocalisation -> Estimation distance
 *  - Récupérer de manière dynamique le nom des skills à afficher (+ niveau de maîtrise)
*/
const MainCard = ({
  name,
  localisation,
  avatar,
  skillsText,
  buttonText,
  skills = [],
}) => (
  <Card padding="28-28" shadow="lighter">
    <div className={css.mainCard}>
      <div className={css.contentWrapper}>
        <div className={css.content}>
          <div className={css.profile}>
            <Avatar src={avatar} name={name} size="small" />
            <div className={css.name}>{name}</div>
            <div className={css.localisation}>{localisation}</div>
          </div>
          <div className={css.skillText}>
            {skillsText}
            {name}
&nbsp;
          </div>
          <div className={css.skills}>
            {skills.slice(0, 6).map(skill => (
              <SkillCard key={skill} img={skill} size="large" className={css.skill} />
            ))}
            {skills.length > 6 && <SkillCard content={`+${skills.length - 6}`} size="small" className={css.skill} />}
            {skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
          </div>
          <Button background="blue" shadow="lighter" small>
            {buttonText}
          </Button>
        </div>
      </div>
    </div >
  </Card >
);

export default MainCard;
