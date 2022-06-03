import css from './home.module.scss';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

const Home = ({
  username,
  name,
  localisation,
  avatar,
  avatarBorder,
  offerTitle,
  offerDesc,
  offerLink,
  offers = [],
  skillsText,
  skills = [],
  buttonText,
  buttonRoute,
}) => (
  <>
    <div className={css.card}>
      <div className={css.center}>
        <div style={{ margin: '50px 0' }}>
          <MainCard
            username={username}
            name={name}
            localisation={localisation}
            avatar={avatar}
            avatarBorder={avatarBorder}
            offerTitle={offerTitle}
            offerDesc={offerDesc}
            offerLink={offerLink}
            offers={offers}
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
    </div>
  </>
);

export default Home;
