import useTranslation from 'next-translate/useTranslation';

import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';

import css from './cvPage.module.scss';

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
        <Avatar src={profile.avatar} name={profile.name} size="large" />
        <div className={css.userTitle}>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
        </div>
      </div>
       
      <div className={css.content}>
        <Card className={css.profile} 
          shadow="lighter"
        >
          <h3>
            {t('common:profile')}
          </h3>
          <p>
            {profile.description}
          </p>
          <Card className={css.skills} 
            shadow="none" 
            background="transparent"
          >
            <h3>{t('skills')}</h3>
            <div className={css.skillsIcons}>
              {profile.skills.slice(0, 10).map(skill => (
                <SkillCard
                  key={skill.title}
                  {...skill}
                />
              ))}
              {profile.skills.length > 6 && <SkillCard content={`+${profile.skills.length - 10}`} />}
              {profile.skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
            </div>
          </Card>
        </Card>
        <Card className={css.contacts} 
          shadow="lighter"
        >
          <h3>
            {t('contact')}
          </h3>
          <p>
            <b>
              {t('phone')}
            </b>
            {t('common:colonSpacing')}
            {profile.phone}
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
            {profile.address}
          </p>
          <p>
            <b>
              {t('linkedin')}
            </b>
            {t('common:colonSpacing')}
            {profile.linkedin}
          </p>
        </Card>
        <Card className={css.experiences} 
          shadow="lighter"
        >
          <h3>
            {t('experience')}
          </h3>
          {profile.experiences.map(experience => (
            <div key={experience.title} className={css.experience}>
              <h5>{experience.title}</h5>
              <div>
                {experience.company}
                {t('from')}
                {experience.startDate}
                {t('to')}
                {experience.endDate}
              </div>
            </div>
          ))}
        </Card>
        <Card className={css.educations} 
          shadow="lighter"
        >
          <h3>
            {t('education')}
          </h3>
          {profile.educations.map(education => (
            <div key={education.title} className={css.education}>
              <h5>
                {education.title}
              </h5>
              <div>
                {education.school}
                {t('from')}
                {education.startDate}
                {t('to')}
                {education.endDate}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </Card>
  );
};
export default CvPage;
