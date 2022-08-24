import PropTypes from 'prop-types';
import css from './label.module.scss';

/**
 * Label component. This component is custom label.
 *
 * @param {string} label - Define the text of label.
 * @param {bool} small - Define the size of label (padding: 10px 74px /padding: 6px 15px)
*/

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
