import { useState } from 'react';

import SearchInput from 'components/input/searchInput';
import Select from 'components/select/select';
import FilterCheckbox from 'components/FilterCheckbox/FilterCheckbox';

import css from './sidebarCvTheque.module.scss';

// const DISTANCE_CHOICES = [
//   { value: '0-25', label: 'À moins de 25km' },
//   { value: '25-35', label: 'Entre 25km et 35km' },
//   { value: '35-50', label: 'Entre 35km et 50km' },
//   { value: '50-80', label: 'Entre 50km et 80km' },
//   { value: '80-100', label: 'Entre 80km et 100km' },
//   { value: '100-+', label: 'À plus de 100km' },
// ];

// const EXPERIENCE_CHOICES = [
//   { value: '0-1', label: "Moins d'un an" },
//   { value: '1-2', label: 'Entre 1 et 2 ans' },
//   { value: '3-5', label: 'Entre 3 et 5 ans' },
//   { value: '6-10', label: 'Entre 6 et 10 ans' },
//   { value: '10-+', label: 'Plus de 10 ans' },
// ];

const SidebarCvTheque = ({ filterCV,filterLocation, filterCompetence }) => {
  const [distanceSelected, setDistanceSelected] = useState('0-25');
  const [, setExperienceProSelected] = useState([]);
  const [, setTitleSelected] = useState([]);
  const [, setContractSelected] = useState([]);

  // const [titleChoices] = useState([
  //   { value: 'Monteur vidéo', label: 'Monteur vidéo' },
  //   { value: 'Développeur', label: 'Développeur' },
  //   { value: 'Chargé de communication', label: 'Chargé de communication' },
  //   { value: 'Architecte', label: 'Architecte' },
  //   { value: 'Architecte réseau', label: 'Architecte réseau' },
  // ]);
  // const [contractChoices] = useState([
  //   { value: 'Thales', label: 'Thales' },
  //   { value: 'Wiko', label: 'Wiko' },
  //   { value: 'IBM', label: 'IBM' },
  //   { value: 'CMA CGM', label: 'CMA CGM' },
  //   { value: 'H&M', label: 'H&M' },
  // ]);

  const handleCvFilter = value => {
    // console.log(value);
    filterCV(value);
  };

  const handleLocationFilter = value => {
    // console.log(value);
    filterLocation(value);
  };

  const handleCompetenceFilter = value => {
    // console.log(value);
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
      {/* <h4>Distance :</h4> */}
      {/* <Select
        selected={distanceSelected}
        setSelected={setDistanceSelected}
        items={DISTANCE_CHOICES}
      />
      <div className={css.filterCheckbox}>
        <FilterCheckbox
          label="Année d'expérience professionelle :"
          list={EXPERIENCE_CHOICES}
          onChange={setExperienceProSelected}
        />
      </div>
      <div className={css.filterCheckbox}>
        <FilterCheckbox
          label="Titre de poste :"
          list={titleChoices}
          onChange={setTitleSelected}
        />
      </div>
      <div className={css.filterCheckbox}>
        <FilterCheckbox
          label="Contrat :"
          list={contractChoices}
          onChange={setContractSelected}
        />
      </div> */}
    </div>
  );
};

export default SidebarCvTheque;
