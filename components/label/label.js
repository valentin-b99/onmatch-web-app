import PropTypes from 'prop-types';
import css from './label.module.scss';

const Label = ({ label, small }) => (
  <div className={`${css.label} ${small ? css.small : ''}`}>
    {label}
  </div>
);

Label.propTypes = {
  label: PropTypes.string.isRequired,
  small: PropTypes.bool,
};

Label.defaultProps = {
  small: false,
};

export default Label;
