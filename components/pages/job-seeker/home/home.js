import css from './home.module.scss';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

/**
 * HomeJobSeeker page's component.
 *
 * @param {string} companyName - Define the name of the company of the job application.
 * @param {string} city - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} title - Define the offer title the user postulate for.
 * @param {string} description - Define the description of the offer for which the user is applying for.
 * @param {Object[]} skills - Define skills information (id, icon, title).
 * @param {Object[]} details - Define the informations of the job offer (id, text, label).
 * @param {boolean} isRecruiter - Define the page content for job Seeker.
*/

const HomeJobSeeker = ({
  isRecruiter,
  companyName,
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
