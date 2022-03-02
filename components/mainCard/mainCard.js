import Button from 'components/button/button';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';
import css from './mainCard.module.scss';

/**
 * MainCard component.
 *
 * @param {string} name - Define the name of the user.
 * @param {string} localisation - Define the localisation of the user.
 * @param {string} avatar - Define the link of the image of the user avatar.
 * @param {string} profession - Define the user's profession.
 * @param {string} resume - Define the link of the resume of the user.
 * @param {string} offer - Define the offer the user postulate for.
 * @param {string} offerLink - Define  the link of the offer for which the user is applying.
 * @param {string} buttonText - Define the text of the button at the bottom of the maincard.
 * @param {string} skillsText - Define the text above the skills.
 * @param {Array} skills - Define the skills image of the user.
 * 
 * TODO :
 *  - Géolocalisation -> Estimation distance
 *  - Récupérer de manière dynamique le nom des skills à afficher (+ niveau de maîtrise)
*/
const MainCard = ({
  name,
  localisation,
  avatar,
  profession,
  resume,
  offer,
  offerLink,
  buttonText,
  skillsText,
  skills = [],
}) => (
  <Card padding="28-28" shadow="lighter">
    <div className={css.mainCard}>
      <div className={css.contentWrapper}>
        <div className={css.content}>
          <div className={css.profile}>
            <Avatar src={avatar} name={name} size="medium" />
            <div className={css.text}>
              <div className={css.name}>
                {name}
              </div>
              <div className={css.localisation}>
                {localisation}
                <br />
                <i className="omi-map-point" />
                &nbsp;
                ~35 km
              </div>
            </div>
          </div>
          <div className={css.title}>
            {profession}
            <div className={css.link}>
              <a href={resume}>
                Voir son CV
              </a>
            </div>
          </div>
          A postulé:
          <div className={css.title}>
            {offer}
            <div className={css.link}>
              <a href={offerLink}>
                Consultez l&apos;offre
              </a>
            </div>
          </div>
          <div className={css.skillText}>
            {skillsText}
            {name}
          </div>
          <div className={css.skills}>
            {skills.slice(0, 6).map(skill => (
              <SkillCard key={skill} img={skill} size="large" className={css.skill} />
            ))}
            {skills.length > 6 && <SkillCard content={`+${skills.length - 6}`} size="small" className={css.skill} />}
            {skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
          </div>
          <Button size="small" background="blue">
            {buttonText}
          </Button>
        </div>
      </div>
    </div >
  </Card >
);

export default MainCard;
