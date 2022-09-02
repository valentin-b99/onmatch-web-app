import { useRef } from 'react';
import css from './avatar.module.scss';

const handleEdit = () => {
  const input = document.querySelector('input[type=file]');
  const avatar = document.querySelector('img');
  const reader = new FileReader;
  const file = input.files[0];
  
  if (file) {
    reader.readAsDataURL(file);
  }
  reader.onloadend = () => {
    avatar.src = reader.result;
  };
};

/**
 * Avatar component.
 *
 * @param {string} src - Define avatar's picture.
 * @param {string} name - Define avatar's name and alt.
 * @param {string} size - Define avatar's size (small or medium or large).
 * @param {string} status - Define badge's status (connected or absent or busy or disconnected.
 * @param {Function} handleEdit - Set user's avatar value (edit data & display)
 *
 * @todo function handleEdit
*/
const Avatar = ({
  src,
  name,
  size = 'small',
  status,
}) => {
  const inputRef = useRef();
  
  return (
    <div className={`${css.avatar} ${css[size]}`}>
      <img 
        src={src} 
        name={name} 
        alt={name}
      />
      {handleEdit && (
        <div className={css.edit}>
          <input
            ref={inputRef}
            id="selectedFile"
            type="file"
            className={css.input}
            accept=".jpg, .png, .jpeg" 
            onChange={handleEdit}
          />
          <button
            type="button"
            className={css.button}
          >
            <i className="omi-pen" />
          </button>
          
        </div>  
      )}
      {status && (
        <span className={`${css.status} ${css[status]}`} />
      )}
    </div>
  );
};

export default Avatar;
