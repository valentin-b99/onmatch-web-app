import css from './avatar.module.scss';

function renderSwitch(state) {
  switch(state) {
    case 'connected':
      return ('#4AD082');
    case 'absent':
      return ('#FDB913');
    case 'busy':
      return ('#C4314B');
    case 'offline':
      return ('#E1E1E1');
    default:
      return null;
  }
}

const Avatar = ({
  id,
  src,
  alt,
  size,
  state,
  edit,
}) => (
  
  <div className={css.avatar} style={size ? { width:('%s', size), height:('%s', size) } : null}>
    <img className={css.avatar}
      id={id} 
      src={src} 
      alt={alt} 
      style={size ? { width:('%s', size), height:('%s', size) } : null}
    />
    { 
      state ? <button 
      className={css.badge} 
      type="button" 
      style={{ background:('%s', renderSwitch(state)) }}> </button> : null 
    }
    {
      edit ? <button 
      className={css.edit} 
      type="button">
        E
      </button> : null 
    }
  </div>
);

export default Avatar;