import Link from 'next/link';
import css from './button.module.scss';
import { stringCapitalize } from 'utils/formatTools';

const LinkWrapper = ({ link, children }) => (
  <>
    {link ? (
      <Link href={`${link}`}>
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
 * @param {string} className - Define the className of button's component.
 * @param {string} border - Define the color of border.
 * @param {string} img - Define the icon of button with a link
 * @param {string} shadow - Define the shadow of the card. (light or strong)
 * @param {string} background - Define the background of the button. (white if a flat icon) 
 * @param {string} padding - Define the padding of the button, for later use. (13-30 by default)
 * @param {string} color - Define the text color of the button.
 * @param {bool} flat - Put the button in a flater shape.
 * @param {object} children - Define the component put inside the button (text / icon+text)
 * 
 * TODO:
 * - icon + text (children)
*/

const Button = ({
  link,
  className,
  border,
  img,
  shadow = 'light',
  background = 'light',
  padding = '13-30',
  color = 'white',
  flat = false,
  children,
}) => (
  <div>
    <LinkWrapper link={link}>
      <button
        type="button"
        className={`
            ${css.button
  } ${children ? '' : css.icon
  } ${border ? `${css.border} ${css[border]}` : ''
  } ${flat ? css[`padding-5-30`] : ''
  } ${css[`padding-${padding}`]
  } ${css[`${className}`]
  } ${css[`bg${stringCapitalize(background)}`]
  } ${css[`color-${stringCapitalize(color)}`]
  } ${css[`shadow${stringCapitalize(shadow)}`]
  }`}
        style={{ backgroundImage: `url(${img})` }}
      >
        <div className={css.content}>
          {children}
        </div>
      </button>
    </LinkWrapper>
    {link && (
      <div className={css.eye}>
        <i className="omi-eye" />
      </div>
    )}
  </div>
);

export default Button;