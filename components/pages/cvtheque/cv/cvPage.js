import useTranslation from 'next-translate/useTranslation';

import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';

import css from './cvPage.module.scss';

import { getFileUrl } from 'utils/getFiles';

const CvPage = ({ profile }) => {
  const { t } = useTranslation('cvtheque');
  return (
    <Card 
      shadow="none" 
      background="greyTooLight" 
      padding="28-28" 
      className={css.profileContainer}
    > 
      <div className={css.head}>
        <Avatar 
          src={getFileUrl(profile?.userInformation?.avatar, 'avatar')} 
          name={profile.userInformation?.firstName} 
          size="large" 
        />
        <div className={css.userTitle}>
          <h1>
            {profile.userInformation?.firstName} 
            {' '}
            {profile.userInformation?.lastName}
          </h1>
          <h2>{profile.userInformation?.title}</h2>
        </div>
      </div>
       
      <div className={css.content}>
        <Card className={css.profile} shadow="lighter">
          <h3>
            {t('common:profile')}
          </h3>
          <p>
            {profile.userInformation?.description}
          </p>
          <Card className={css.skills} shadow="none" background="transparent">
            <h3>{t('skills')}</h3>
            <div className={css.skillsIcons}>
              {profile.userSkills.slice(0, 10).map(skill => (
                <SkillCard key={skill.skill.icon.id} img={skill.skill.icon.url} title={skill.skill.name}/>
              ))}
              {profile.userSkills.length > 6 && <SkillCard content={`+${profile.userSkills.length - 10}`} />}
              {profile.userSkills.length === 0 && <span className={css.empty}>Aucun skills</span>}
            </div>
          </Card>
        </Card>
        <Card className={css.contacts} shadow="lighter">
          <h3>
            {t('contact')}
          </h3>
          <p>
            <b>
              {t('phone')}
            </b>
            {t('common:colonSpacing')}
            {profile.userInformation?.phone}
          </p>
          <p>
            <b>
              {t('common:email')}
            </b>
            {t('common:colonSpacing')}
            {profile.email}
          </p>
          <p>
            <b>
              {t('location')}
            </b>
            {t('common:colonSpacing')}
            {profile.userInformation?.city}
          </p>
          <p>
            <b>
              {t('linkedin')}
            </b>
            {t('common:colonSpacing')}
            {profile.userInformation?.linkedin}
          </p>
        </Card>
        <Card className={css.experiences} shadow="lighter">
          <h3>
            {t('experience')}
          </h3>
          {profile.experiences.map(experience => (
            <div key={experience.id} className={css.experience}>
              <h5>{experience.title}</h5>
              <div>
                {experience.company}
                {t('from')}
                {experience.fromDate}
                {t('to')}
                {experience.toDate}
              </div>
            </div>
          ))}
        </Card>
        <Card className={css.educations} shadow="lighter">
          <h3>
            {t('education')}
          </h3>
          {profile.educations.map(education => (
            <div key={education.id} className={css.education}>
              <h5>
                {education.title}
              </h5>
              <div>
                {education.school}
                {t('from')}
                {education.fromDate}
                {t('to')}
                {education.toDate}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </Card>
  );
};
export default CvPage;
