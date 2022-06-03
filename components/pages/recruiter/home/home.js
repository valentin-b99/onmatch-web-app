import css from './home.module.scss';
import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

const Home = ({
  username,
  name,
  localisation,
  avatar,
  profession,
  job,
  jobLink,
  resume,
  skillsText,
  buttonText,
  buttonRoute,
  skills,
}) => (
  <>
    <div className={css.card}>
      <div className={css.center}>
        <MainCard
          username={username}
          name={name}
          localisation={localisation}
          avatar={avatar}
          profession={profession}
          job={job}
          jobLink={jobLink}
          resume={resume}
          skillsText={skillsText}
          skills={skills}
          buttonText={buttonText}
          buttonRoute={buttonRoute}
        />
      </div>
    </div>
    <div className={css.buttons}>
      <Button background="red" icon="thumb-up" className={css.thumbDown} />
      <Button size="small" background="white" color="blueLight" shadow="lighter" small icon="star" />
      <Button background="green" icon="thumb-up" />
    </div>
  </>
);

export default Home;