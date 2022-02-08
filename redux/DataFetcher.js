import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import Strapi from 'strapi-sdk-js';

import { set as setUser } from './user/actions';
import strapiConfig from 'strapi.config';

const PATHNAME_LOGIN_NOT_REQUIRED = ['/login', '/register', '/doc'];

export const strapi = new Strapi(strapiConfig);

const DataFetcher = ({ children }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(async () => {
    if (!process.browser) return;

    await strapi.fetchUser();

    if (strapi?.user) {
      dispatch(setUser(strapi.user));
    }

    if (!strapi?.user && !PATHNAME_LOGIN_NOT_REQUIRED.some(path => router.pathname.startsWith(path))) {
      router.push('/login', '/login');
    } else if (strapi?.user && PATHNAME_LOGIN_NOT_REQUIRED.some(path => router.pathname.startsWith(path))) {
      router.push('/', '/');
    }
  }, [strapi?.user]);

  return children;
};

export default DataFetcher;
