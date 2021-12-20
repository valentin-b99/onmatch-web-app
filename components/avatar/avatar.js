import css from './avatar.module.scss';

/**
 * Buttons component. This component is custom button.
 *
 * @param {string} src - Define avatar's picture.
 * @param {string} name - Define avatar's name and alt.
 * @param {string} size - Define avatar's size (small => [100x100]px || large => [125x125]px).
 * @param {string} status - Define badge's status (Connected/Absent/Busy/Disconnected) & color (green/yellow/red/grey).
 * @param {string} handleEdit - Set an edit button and call it function.
 * 
 * @todo function handleEdit
*/

const Avatar = ({
  src,
  name,
  size,
  status,
  handleEdit,
}) => (
  <div>
    { size  
      && <div className={css[`avatar-${size}`]}>
        <img className={css[`avatar-${size}`]} src={src} name={name} alt={name}/>
        { status 
          && <button className={`${css.badge} ${css[`status${status}`]}`} type="button">
            &nbsp;
          </button>
        }
        {
          handleEdit
          && <button className={css.edit} type="button">
            E 
          </button>
        }
      </div>
    }
  </div>
);

export default Avatar;