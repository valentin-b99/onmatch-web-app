import Link from 'next/link';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';
import css from './profileCard.module.scss';


const LinkWrapper = ({ id, children }) => (
  <>
    {id ? (
      <Link href={`/cvtheque/${id}`}>
        <a>
          {children}
        </a>
      </Link>
    ) : children}
  </>
);

/**
 * ProfileCard component.
 *
 * @param {int} id - Define the id of the user for the link (can be empty => no link).
 * @param {string} name - Define the name of the user.
 * @param {string} title - Define the work of the user.
 * @param {string} avatar - Define the link of the image of the user avatar.
 * @param {Array} skills - Define the skills image of the user.
*/
const ProfileCard = ({
  id,
  name,
  title,
  avatar,
  skills = [],
}) => (
  <LinkWrapper id={id}>
    <Card padding="15-20" shadow="lighter" backgroundHover="GreyExtraLightHoverDarken">
      <div className={css.profileCard}>
        <Avatar src={avatar} name={name} size="small" />
        <div className={css.contentWrapper}>
          <div className={css.content}>
            <div className={css.name}>{name}</div>
            <div className={css.work}>{title}</div>
            <div className={css.skills}>
              {skills.slice(0, 6).map(skill => (
                <SkillCard key={skill.title} img={skill.img} size="small" className={css.skill} />
              ))}
              {skills.length > 6 && <SkillCard content={`+${skills.length - 6}`} size="small" className={css.skill} />}
              {skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
              {/* TODO TRANSLATE */}
            </div>
          </div>
          {id && (
            <div className={css.eye}>
              <i className="omi-eye" />
            </div>
          )}
        </div>
      </div>
    </Card>
  </LinkWrapper>
);

export default ProfileCard;
