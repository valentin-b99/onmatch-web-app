import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import SkillCard from 'components/skillCard/skillCard';

import css from './cvPage.module.scss';

const CvPage = ({ profile }) => (
  <Card
    shadow="lighter"
    background="GreyExtraLight"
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
    <div>
      <h3>Profil</h3>
      <p>{profile.description}</p>
    </div>
    <div>
      <h3>Compétences</h3>
      <div className={css.skills}>
        {profile.skills.slice(0, 10).map(skill => (
          <SkillCard
            key={skill.title}
            {...skill}
          />
        ))}
        {profile.skills.length > 6 && <SkillCard content={`+${profile.skills.length - 10}`} />}
        {profile.skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
      </div>
    </div>
    <div>
      <h3>Expériences professionnelle</h3>
      {profile.experiences.map(experience => (
        <div key={experience.title} className={css.experience}>
          <h5>{experience.title}</h5>
          <div>
            {experience.company}
            &nbsp;|&nbsp;De&nbsp;
            {experience.startDate}
            &nbsp;à&nbsp;
            {experience.endDate}
          </div>
        </div>
      ))}
    </div>
    <div>
      <h3>Parcours universitaire</h3>
      {profile.educations.map(education => (
        <div key={education.title} className={css.education}>
          <h5>{education.title}</h5>
          <div>
            {education.school}
            &nbsp;|&nbsp;De&nbsp;
            {education.startDate}
            &nbsp;à&nbsp;
            {education.endDate}
          </div>
        </div>
      ))}
    </div>
    <div className={css.contacts}>
      <h3>Coordonnées</h3>
      <p>
        Téléphone :&nbsp;
        {profile.phone}
      </p>
      <p>
        Email :&nbsp;
        {profile.email}
      </p>
      <p>
        Adresse :&nbsp;
        {profile.address}
      </p>
      <p>
        LinkedIn :&nbsp;
        {profile.linkedin}
      </p>
    </div>
  </Card>
);

export default CvPage;
