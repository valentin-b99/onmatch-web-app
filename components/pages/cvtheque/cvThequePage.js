import css from './cvThequePage.module.scss';
import ProfileCard from 'components/profileCard/profileCard';

const CvThequePage = ({ listCvs }) => {
  return (
  <div className={css.profileContainer}>
    {listCvs.map(profile => (
      <div key={profile.id} className={css.profileCard}>
        <ProfileCard {...profile} />
      </div>
    ))}
  </div>
  );
};

export default CvThequePage;
