import PropTypes from 'prop-types';
import Style from './label.module.scss';

const Label = ({ label, small }) => (
  <div className={`${Style.label} ${small ? Style.small : ''}`}>
    {label}
  </div>
);

Label.propTypes = {
  label: PropTypes.string.isRequired,
  small: PropTypes.bool,
};

export default Label;
