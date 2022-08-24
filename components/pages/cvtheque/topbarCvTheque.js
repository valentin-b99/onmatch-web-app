import Link from 'next/link';

import css from './topbarCvTheque.module.scss';

const TopbarCvTheque = ({ profile }) => (
  <div className={css.topbarCvTheque}>
    <h3>CvThèque</h3>
    {profile && (
      <h3>
        <Link href="#">
          <a>
            <i className="omi-eye" />
          </a>
        </Link>
      </h3>
    )}
  </div>
);

export default TopbarCvTheque;
