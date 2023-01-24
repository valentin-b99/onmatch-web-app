
import SearchInput from 'components/input/searchInput';

import css from './sidebarCvTheque.module.scss';


const SidebarCvTheque = ({ filterCV,filterLocation, filterCompetence }) => {

  const handleCvFilter = value => {
    filterCV(value);
  };

  const handleLocationFilter = value => {
    filterLocation(value);
  };

  const handleCompetenceFilter = value => {
    filterCompetence(value);
  };
  return (
    <div className={css.sidebarCvTheque}>
      <SearchInput id="search-cv" label="Rechercher un CV" withIcon className={css.searchInput} 
        onChange={e => handleCvFilter(e.target.value)}/>
      <h4>Quoi :</h4>
      <SearchInput id="search-what" label="Commercial, Développeur..." className={css.searchInput} 
        onChange={e => handleCompetenceFilter(e.target.value)} />
      <h4>Où :</h4>
      <SearchInput id="search-where" label="Marseille, Montpellier..." className={css.searchInput} 
        onChange={e => handleLocationFilter(e.target.value)} />
    </div>
  );
};

export default SidebarCvTheque;
