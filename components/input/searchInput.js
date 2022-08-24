import TextInput from './input';

import css from './searchInput.module.scss';


/**
 * TextInput component. This component is custom text input with the search style.
 * This component user the same props as input.
*/
const SearchInput = ({ withIcon, className = '', label, ...rest }) => (
  <TextInput
    className={`${css.searchInput} ${withIcon ? css.withIcon : ''} ${className}`}
    placeholder={label}
    {...rest}
  />
);

export default SearchInput;
