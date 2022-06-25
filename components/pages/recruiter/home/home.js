import css from './home.module.scss';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

const HomeRecruiter = ({
  firstName,
  lastName,
  city,
  avatar,
  title,
  description,
  details,
  buttonRoute,
  skills,
}) => (
  <>
    <div className={css.card}>
      <div className={css.center}>
        <MainCard
          firstName={firstName}
          lastName={lastName}
          city={city}
          avatar={avatar}
          title={title}
          description={description}
          details={details}
          buttonRoute={buttonRoute}
          skills={skills}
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

export default HomeRecruiter;