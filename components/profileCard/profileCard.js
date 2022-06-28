import Link from 'next/link';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';
import css from './profileCard.module.scss';


const LinkWrapper = ({ username, children }) => (
  <>
    {username ? (
      <Link href={`/profile/${username}`}>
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
 * @param {string} username - Define the username of the user for the link (can be empty => no link).
 * @param {string} name - Define the name of the user.
 * @param {string} work - Define the work of the user.
 * @param {string} avatar - Define the link of the image of the user avatar.
 * @param {Array} skills - Define the skills image of the user.
*/
const ProfileCard = ({
  username,
  name,
  work,
  avatar,
  skills = [],
}) => (
  <LinkWrapper username={username}>
    <Card padding="15-20" shadow="lighter" backgroundHover="GreyExtraLightHoverDarken">
      <div className={css.profileCard}>
        <Avatar src={avatar} name={name} size="small" />
        <div className={css.contentWrapper}>
          <div className={css.content}>
            <div className={css.name}>{name}</div>
            <div className={css.work}>{work}</div>
            <div className={css.skills}>
              {skills.slice(0, 6).map(skill => (
                <SkillCard key={skill} img={skill} size="small" className={css.skill} />
              ))}
              {skills.length > 6 && <SkillCard content={`+${skills.length - 6}`} size="small" className={css.skill} />}
              {skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
              {/* TODO TRANSLATE */}
            </div>
          </div>
          {username && (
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
