import useTranslation from 'next-translate/useTranslation';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';
import css from './applicationCard.module.scss';
import { getFileUrl } from 'utils/getFiles';

const LinkWrapper = ({ id, children, handleOnClick }) => (
  <>
    {id ? (
      <a aria-hidden="true" onClick={handleOnClick}>
        {children}
      </a>
    ) : children}
  </>
);

// /job-seekers/applications/:idApplication/questions/:idQuestion/answers
/**
 * ApplicationCard component.
 *
 * @param {int} id - Define the id of the user for the link (can be empty => no link).
 * @param {string} name - Define the name of the user.
 * @param {string} title - Define the work of the user.
 * @param {string} avatar - Define the link of the image of the user avatar.
 * @param {Array} skills - Define the skills image of the user.
*/
const ApplicationCard = ({
  id,
  userInformation,
  userSkills,
  status,
  handleOnClick,
  className,
}) => {
  const { t } = useTranslation('applications');

  return (
    <LinkWrapper id={id} handleOnClick={handleOnClick}>
      <Card className={className} padding="15-20" shadow="lighter" backgroundHover="GreyExtraLightHoverDarken">
        <div className={css.applicationCard}>
          <Avatar src={getFileUrl(userInformation?.avatar, 'avatar')} name={userInformation?.firstName} size="small" />
          <div className={css.contentWrapper}>
            <div className={css.content}>
              <div className={css.name}>
                {`${userInformation?.firstName} ${userInformation?.lastName}`}
              </div>
              <div className={css.work}>{userInformation?.title}</div>
              {userSkills && <div className={css.skills}>
                {userSkills.slice(0, 6).map(skill => (
                  <SkillCard key={skill.skill.icon.id} img={skill.skill.icon.url} size="small" className={css.skill} />
                ))}
                { userSkills.length > 12 && <SkillCard content={`+${userSkills.length - 12}`}
                  size="small" className={css.skill} />}
                {userSkills.length === 0 && <span className={css.empty}>{t('noSkills')}</span>}
              </div>}
            </div>
            <div className={css.status}>
              <div className={css[status === 'pre_interview_viewed' ? 'preInterviewViewed' : status]}>
                {t(status)}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </LinkWrapper>
  );
};

export default ApplicationCard;
