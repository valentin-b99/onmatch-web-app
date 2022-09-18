import pick from 'ramda/src/pick';


const keys = [
  'locale',
];

export const initialState = {
  locale: 'fr',
  email: undefined,
  id: undefined,
  firstName: undefined,
  lastName: undefined,
  applications: undefined,
};

const localStorageKey = 'user';
const pickSaved = pick(keys);

export const load = () => {
  const localStorageData = window.localStorage.getItem(localStorageKey);
  return {
    ...initialState,
    ...pickSaved(localStorageData ? JSON.parse(localStorageData) : {}),
  };
};

export const save = data => {
  const ret = pickSaved(data);
  window.localStorage.setItem(localStorageKey, JSON.stringify(ret));
  return data;
};
