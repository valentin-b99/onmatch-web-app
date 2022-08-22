import css from './home.module.scss';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

/**
 * HomeJobSeeker page's component.
 *
 * @param {boolean} isRecruiter - Define the page content for job Seeker.
 * @param {string} companyName - Define the name of the company of the job application.
 * @param {string} city - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} title - Define the offer title the user postulate for.
 * @param {string} description - Define the description of the offer for which the user is applying for.
 * @param {string} buttonRoute - Define link which button redirect on click.
 * @param {Object[]} details - Define details for page's mainCard. 
 * @param {number} detail.id - Define detail's id for map display's key.
 * @param {string} detail.text - Define information's context.
 * @param {string} detail.label - Define information displayed as label.
 * @param {Object[]} skills - Define the skills' image.
 * @param {number} skill.id - Define skill's id for map display's key.
 * @param {string} skill.icon - Define the skill's icon.
 * @param {string} skill.title - Define the skill's title.
 * @param {string} skill.subtitle - Define details related to skill's mastery degree. (needed)
*/

const HomeJobSeeker = ({
  isRecruiter,
  companyName,
  city,
  avatar,
  title,
  buttonRoute,
  description,
  details,
  skills,
}) => (
  <>
    <div className={css.card}>
      <MainCard
        isRecruiter={isRecruiter}
        companyName={companyName}
        city={city}
        avatar={avatar}
        title={title}
        description={description}
        details={details}
        buttonRoute={buttonRoute}
        skills={skills}  
      />
      <div className={css.buttons}>
        <Button background="red" icon="thumb-up" className={css.thumbDown} />
        <Button size="small" background="white" color="blueLight" shadow="lighter" small icon="star" />
        <Button background="green" icon="thumb-up" />
      </div>
    </div>
  </>
);

export default HomeJobSeeker;
