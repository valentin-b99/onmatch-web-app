import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

import css from './Navbar.module.scss';

const TYPE_MAPPING = {
  jobSeeker: {
    home: '/',
    file: '/applications',
    bubble: '/messages',
    settings: '/settings',
  },
  recruiter: {
    home: '/',
    file: '/applications',
    bubble: '/messages',
    books: '/cvtheque',
  },
};

const Navbar = ({ type, messagesCount }) => {
  const router = useRouter();

  return (
    <div className={css.navbarContainer}>
      <nav className={css.wrapper}>
        {TYPE_MAPPING[type] && Object.entries(TYPE_MAPPING[type]).map(([icon, link]) => (
          <Link href={link} key={icon}>
            <a
              href={link}
              className={router.pathname === link ? css.active : null}
            >
              {icon === 'bubble' && !!messagesCount && (
                <span className={css.messagesCount}>
                  {messagesCount}
                </span>
              )}
              <i className={`omi-${icon}`} />
            </a>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;
