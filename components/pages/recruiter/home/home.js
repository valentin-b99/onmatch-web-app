import css from './home.module.scss';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

/**
 * HomeRecruiter component.
 *
 * @param {string} firstName - Define the mainCard job-seeker's first name.
 * @param {string} lastName - Define the mainCard job-seeker's last name.
 * @param {string} avatar - Define the link of the image of mainCard job-seeker's avatar / company logo.
 * @param {string} city - Define the location of the job-seeker compared to company.
 * @param {string} title - Define the title to show on card.
 * @param {string} description - Define the description to show on card.
 * @param {string} buttonRoute - Define link which button redirect on click.
 * @param {Object[]} details - Define details for page'smainCard.
 * @param {number} detail.id - Define detail's id for map display's key.
 * @param {string} detail.text - Define information's context.
 * @param {string} detail.label - Define information displayed as label.
 * @param {Object[]} skills - Define the skills image of the user.
 * @param {number} skill.id - Define skill's id for map display's key.
 * @param {string} skill.icon - Define the skill's icon.
 * @param {string} skill.title - Define the skill's title.
 * @param {string} skill.subtitle - Define details related to skill's mastery degree. (acquired)
 *
*/

const HomeRecruiter = ({
  firstName,
  lastName,
  avatar,
  city,
  title,
  description,
  buttonRoute,
  details,
  skills,
}) => (
  <>
    <div className={css.card}>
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
    <div className={css.buttons}>
      <Button background="red" icon="thumb-up" className={css.thumbDown} />
      <Button size="small" background="white" color="blueLight" shadow="lighter" small icon="star" />
      <Button background="green" icon="thumb-up" />
    </div>
  </>
);

export default HomeRecruiter;