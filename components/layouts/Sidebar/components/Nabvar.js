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
    settings: '/cvtheque', // TODO ADD CHANGE ICON
  },
};

const Navbar = ({ type, messagesCount }) => {
  const router = useRouter();
  const sliderRef = useRef();
  const activeRef = useRef();

  const onMouseEnterHandler = e => {
    const sliderElem = sliderRef.current;
    const hoveredElem = e.target;

    sliderElem.style.left = `${hoveredElem.getBoundingClientRect().left}px`;
    sliderElem.style.width = `${hoveredElem.clientWidth}px`;
  };

  const onMouseLeaveHandler = () => {
    const sliderElem = sliderRef.current;
    const activeElem = activeRef.current;
    if (!activeElem) return;

    sliderElem.style.left = `${activeElem.getBoundingClientRect().left}px`;
    sliderElem.style.width = `${activeElem.clientWidth}px`;
  };

  useEffect(onMouseLeaveHandler, [activeRef.current]);

  return (
    <div className={css.navbarContainer}>
      <div className={css.slider} ref={sliderRef} />
      <nav className={css.wrapper}>
        {TYPE_MAPPING[type] && Object.entries(TYPE_MAPPING[type]).map(([icon, link]) => (
          <Link href={link} key={icon}>
            <a
              href={link}
              className={router.pathname === link ? css.active : null}
              ref={router.pathname === link ? activeRef : null}
              onMouseEnter={onMouseEnterHandler}
              onMouseLeave={onMouseLeaveHandler}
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
