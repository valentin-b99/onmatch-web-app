import Link from 'next/link';
import css from './button.module.scss';
import { stringCapitalize } from 'utils/formatTools';

const ButtonWrapper = ({ route, children }) => (
  <>
    {route ? (
      <Link href={route}>
        <a>
          {children}
        </a>
      </Link>
    ) : children}
  </>
);

/**
 * Button component. This component is custom button.
 *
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
 * @param {bool} secondary - Define the component  on the secondary settings (style)
 * @param {bool} tertiary - Define the component  on the tertiary settings (style)
 * 
*/

const Button = ({
  route,
  className = '',
  border,
  icon,
  shadow = 'light',
  background = 'blueLight',
  size = 'medium',
  color = 'white',
  children,
  primary,
  secondary,
  tertiary,
}) => (
    <ButtonWrapper route={route}>
      <div>
        <button
          type="button"
          className={[
            className,
            css.button,
            border ? `${css.border} ${css[border]}` : '',
            primary ? css.primary : '',
            secondary ? css.secondary : '',
            tertiary ? css.tertiary : '',
            children ? '' : css.iconShape,
            icon && !children ? css.noPadding : '',
            css[`size${stringCapitalize(size)}`],
            css[`text${stringCapitalize(color)}`],
            css[`bg${stringCapitalize(background)}`],
            css[`shadow${stringCapitalize(shadow)}`],
          ].join(' ')}
        >
          <div className={css.content}>
            {icon && (
              <div className={!children ? css[`icon${stringCapitalize(size)}`] : ''}>
                <i className={`omi-${icon}`} />
              </div>
            )}
            {children}
          </div>
        </button>
      </div>
    </ButtonWrapper>
  );

export default Button;