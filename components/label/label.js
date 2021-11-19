import PropTypes from 'prop-types';
import Style from './label.module.scss';

const Label = ({ label, small }) => {
        return (
            <div className={Style.Label}>
                <div className={`${small ? Style.labelSmall : Style.labelNormal}`}>
                    {label}
                </div>
            </div>
    );
};

Label.propTypes = {
    label: PropTypes.string.isRequired,
    small: PropTypes.bool,
};

export default Label;