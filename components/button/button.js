import Link from 'next/link';
import css from './button.module.scss';
import { stringCapitalize } from 'utils/formatTools';

const ButtonWrapper = ({ route, children, className, onClick, disabled }) => (
  route && disabled ? (
    <a className={className}>
      {children}
    </a>
  ) : route ? (
    <Link href={route}>
      <a className={className}>
        {children}
      </a>
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={className} disabled={disabled}>
      {children}
    </button>
  )
);

/**
 * Button component. This component is custom button.
 *
 * @param {Function} onClick - Define the function linked to button's component.
 * @param {string} route - Define the link linked to button's component.
 * @param {string} className - Define the className of button's component (one can be pass to component).
 * @param {string} border - Define the color of border (black or blue or blueLight).
 * @param {string} icon - Define the omi icon.
 * @param {string} shadow - Define the shadow of the card. (lighter, light (by default) or strong)
 * @param {string} background - Define the background of the button. (white if a flat icon) (blueLight by default)
 * @param {string} size - Define the size of the button, for later use. (small / medium (by default) / large)
 * @param {string} color - Define the text color of the button.
 * @param {object} children - Define the component put inside the button (text / icon+text)
 * @param {bool} primary - Define the component on the primary settings (style)
 * @param {bool} secondary - Define the component on the secondary settings (style)
 * @param {bool} tertiary - Define the component on the tertiary settings (style)
 * @param {bool} disabled - Define if the component is disabled or not 
 *
*/
const Button = ({
  onClick,
  route,
  className = '',
  border,
  icon,
  shadow = 'light',
  background,
  size = 'medium',
  color = 'white',
  children,
  primary = true,
  secondary,
  tertiary,
  disabled,
}) => (
  <ButtonWrapper
    route={route}
    onClick={onClick}
    disabled={disabled}
    className={[
      className,
      css.button,
      border ? `${css.border} ${css[border]}` : '',
      background ? css[`bg${stringCapitalize(background)}`] : '',
      background && !disabled ? css[`bg${stringCapitalize(background)}HoverDarken`] : '',
      !background && !secondary && !tertiary && primary ? css.bgBlueLight : '',
      !background && !secondary && !tertiary && primary && !disabled ? css.bgBlueLightHoverDarken : '',
      !background && secondary ? css.bgBlue : '',
      !background && secondary && !disabled ? css.bgBlueHoverDarken : '',
      !background && tertiary ? css.bgDarkGrey : '',
      !background && tertiary && !disabled ? css.bgDarkGreyHoverDarken : '',
      disabled ? css.disabled : '',
      children ? '' : css.iconShape,
      icon && !children ? css.noPadding : '',
      css[`size${stringCapitalize(size)}`],
      css[`text${stringCapitalize(color)}`],
      css[`shadow${stringCapitalize(shadow)}`],
    ].join(' ')}
  >
    <div className={css.content}>
      {icon && (
        <div className={!children ? css[`icon${stringCapitalize(size)}`] : css.icon}>
          <i className={`omi-${icon} ${css[`text${stringCapitalize(color)}`]}`} />
        </div>
      )}
      {children}
    </div>
  </ButtonWrapper>
);

export default Button;
