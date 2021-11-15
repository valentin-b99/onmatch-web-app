import css from './avatar.module.scss';

const Avatar = ({
  id,
  src,
  alt,
  size,
}) => (
    <img className={css.avatar} id={id} src={src} alt={alt} 
    style={size ? { width:('%s', size), height:('%s', size) } : null}
    />    
);

export default Avatar;