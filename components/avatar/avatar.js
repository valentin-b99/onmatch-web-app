import { useRef } from 'react';
import css from './avatar.module.scss';

/**
 * Avatar component.
 *
 * @param {string} src - Define avatar's picture.
 * @param {string} name - Define avatar's name and alt.
 * @param {string} size - Define avatar's size (small or medium or large).
 * @param {string} status - Define badge's status (connected or absent or busy or disconnected.
 * @param {Function} handleEdit - Set user's avatar value (edit data & display)
 *
*/

const Avatar = ({
  src,
  name,
  size = 'small',
  status,
  handleEdit,
}) => {
  const fileInputRef = useRef();
  const avatarRef = useRef();

  const handleOnChange = () => {
    const reader = new FileReader();
    const file = fileInputRef.current?.files[0];
    
    if (file) {
      reader.readAsDataURL(file);
    }
    reader.onloadend = () => {
      if(avatarRef.current) {
        avatarRef.current.src = reader.result;
      }
    };

    handleEdit(file);
  };

  return (
    <div className={`${css.avatar} ${css[size]}`}>
      <img 
        ref={avatarRef}
        src={src} 
        name={name} 
        alt={name}
      />
      {handleEdit && (
        <div className={css.edit}>
          <input
            ref={fileInputRef}
            id="selectedFile"
            type="file"
            className={css.input}
            accept=".jpg, .png, .jpeg" 
            onChange={handleOnChange}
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
