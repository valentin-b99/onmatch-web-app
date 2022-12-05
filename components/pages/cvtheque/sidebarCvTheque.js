import { useState } from 'react';

import SearchInput from 'components/input/searchInput';

import css from './sidebarCvTheque.module.scss';

const SidebarCvTheque = () => (
  <div className={css.sidebarCvTheque}>
    <SearchInput id="search-cv" label="Rechercher un CV" value={value} withIcon className={css.searchInput} />
    <h4>Quoi :</h4>
    <SearchInput id="search-what" label="Commercial, Développeur..." className={css.searchInput} />
    <h4>Où :</h4>
    <SearchInput id="search-where" label="Marseille, Montpellier..." className={css.searchInput} />
  </div>
);

export default SidebarCvTheque;
