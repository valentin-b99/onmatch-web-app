import css from './home.module.scss';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

/**
 * HomeRecruiter component.
 *
 * @param {string} firstName - Define the first name of the user.
 * @param {string} lastName - Define the last name of the user.
 * @param {string} avatar - Define the link of the image of the user avatar / company logo.
 * @param {string} city - Define the location of the user / company.
 * @param {string} title - Define the title to show on card.
 * @param {string} description - Define the description to show on card.
 * @param {string} buttonRoute - Define link which button redirect on click.
 * @param {Object[]} details - Define informations on job displayed as label.
 * @param {Object[]} skills - Define the skills image of the user.
 *
*/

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