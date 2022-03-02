import css from './button.module.scss';
import { stringCapitalize } from 'utils/formatTools';

/**
 * Button component. This component is custom button.
 *
 * @param {string} route - Define the link linked to button's component.
 * @param {string} className - Define the className of button's component (one can be pass to component).
 * @param {string} border - Define the color of border.
 * @param {string} icon - Define the omi icon.
 * @param {string} shadow - Define the shadow of the card. (light (by default) or strong)
 * @param {string} background - Define the background of the button. (white if a flat icon) (light by default)
 * @param {string} size - Define the size of the button, for later use. (small / medium (by default) / large)
 * @param {string} color - Define the text color of the button.
 * @param {object} children - Define the component put inside the button (text / icon+text)
 * @param {bool} primary - Define the component on the primary settings (style)
 * @param {bool} secondary - Define the component  on the secondary settings (style)
 * @param {bool} tertiary - Define the component  on the tertiary settings (style)
 * 
*/

const Button = ({
  route,
  className,
  border,
  icon,
  shadow = 'light',
  background = 'light',
  size = 'medium',
  color = 'white',
  children,
  primary,
  secondary,
  tertiary,
}) => (
  <div>
    <button
      type="button"
      className={`
            ${className}
            ${css.button
  } ${border ? `${css.border} ${css[border]}` : ''
  } ${primary ? css.primary : ''
  } ${secondary ? css.secondary : ''
  } ${tertiary ? css.tertiary : ''
  } ${children ? '' : css.iconShape
  } ${css[`size-${stringCapitalize(size)}`]
  } ${css[`color-${stringCapitalize(color)}`]
  } ${css[`bg${stringCapitalize(background)}`]
  } ${css[`shadow${stringCapitalize(shadow)}`]
  }`}
      onClick={() => window.open(route)}
    >
      <div className={css.content}>
        {icon && (
          <div className={`
              ${children ? `` : css[`icon${stringCapitalize(size)}`]}
            `}>
            <i className={`omi-${icon}`} />
              &nbsp;
          </div>
        )}
        {children}
      </div>
    </button>
  </div>
);

export default Button;