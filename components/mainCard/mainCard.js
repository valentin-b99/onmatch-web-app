import Link from 'next/link';

import Label from 'components/label/label';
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
 * @param {string} profession - Define the current occupation of the job seeker.
 * @param {string} resume - Define the link of the resume of the job seeker.
 * @param {string} job - Define the offer asked by the job seeker.
 * @param {string} jobLink - Define the link of the offer asked by the job seeker.
 * @param {string} avatar - Define the link of the image of the user avatar.
 * @param {string} avatarBorder - Define the blue border on avatar (for job-seeker pages).
 * @param {string} profession - Define the user's profession.
 * @param {string} resume - Define the link of the resume of the user.
 * @param {string} offerTitle - Define the offer ttle the user postulate for.
 * @param {string} offerDesc - Define the description of the offer for which the user is applying.
 * @param {string} skillsText - Define the text above the skills.
 * @param {string} buttonRoute - Define link which button redirect on click.
 * @param {string} className - Define the additional classNames on the card
 * @param {Array} skills - Define the skills image of the user.
 * @param {Array} offers - Define the informations of the job offer.
 * @param {bool} jobSeeker - Define the mainCard content (resume and application).
 * @param {bool} recruiter - Define the mainCard content (offer's informations).
 *
*/
const MainCard = ({
  name,
  localisation,
  profession,
  resume,
  job,
  jobLink,
  avatar,
  avatarBorder = false,
  skillsText,
  skills = [],
  offerTitle,
  offerDesc,
  offers = [],
  buttonRoute,
  jobSeeker,
  recruiter,
  className,
}) => (
  <Card padding="28-28" shadow="lighter" className={`${css.card} ${className}`}>
    <div className={css.mainCard}>
      <div className={css.content}>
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
              ~35 km
            </div>
          </div>
        </div>
        <div className={css.center}> 
          { recruiter && (
            <div className={css.offer}>
              <div className={css.title}>
                {offerTitle}
                <div className={css.description}>
                  {offerDesc}
                </div>
              </div>
              {offers.map(offer =>
                <div className={css.offers} key={offer.id}>
                  <div className={css.text}>
                    {offer.text}
                    :&nbsp;
                  </div>
                  <div className={css.label}>
                    <Label label={offer.label} small />
                  </div>
                </div>
              )}
            </div>
          )}
          { jobSeeker && (
            <div className={css.resume}>
              {profession}
              <div className={css.link}>
                <Link href={resume}>
                  <a>
                    Voir son CV
                  </a>
                </Link>
              </div>       
              <div className={css.textOverTitle}>
                A postulé:
              </div>
              {job}
              <div className={css.link}>
                <Link href={jobLink}>
                  <a>
                    Consulter l&apos;offre
                  </a>
                </Link>
              </div>
            </div>
          )}
        </div>
        <div className={css.bottom}>
          <div className={css.skillText}>
            {skillsText}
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
          <div className={jobSeeker ? css.lowButton : css.button}>
            <Button size="small" background="blue" route={buttonRoute}>
              {recruiter && 'En savoir plus'}
              {jobSeeker && `Voir l'entretient vidéo avec ${name.split(' ')[0]}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Card>
);

export default MainCard;
