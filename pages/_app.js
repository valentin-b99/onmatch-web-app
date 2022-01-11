import { useRouter } from 'next/router';
import { useEffect, useState, useMemo } from 'react';
import Strapi from 'strapi-sdk-js';
import storeWrapper from 'redux/store';
import DataFetcher from 'redux/DataFetcher';
import 'styles/globals.scss';

// eslint-disable-next-line no-unused-vars
const PATHNAME_LOGIN_NOT_REQUIRED = ['/login', '/register'];

const App = ({ Component, pageProps }) => {
  const router = useRouter();
  const [previousPath, setPreviousPath] = useState(null);
  const [currentPath, setCurrentPath] = useState(null);

  const strapi = useMemo(() => new Strapi({
    url: process.env.NEXT_PUBLIC_API_URL,
    store: {
      key: 'strapi_jwt',
      useLocalStorage: true,
    },
    axiosOptions: {},
  }), []);

  useEffect(() => {
    /* if (!strapi?.user && !PATHNAME_LOGIN_NOT_REQUIRED.includes(router.pathname)) {
      router.push('/login', '/login');
    } */
  }, [strapi]);

  useEffect(() => {
    setPreviousPath(currentPath);
    setCurrentPath(router.pathname);
  }, [router.pathname]);

  return (
    <DataFetcher>
      <Component {...pageProps} previousPath={previousPath} Strapi={strapi} />
    </DataFetcher>
  );
};

export default storeWrapper.withRedux(App);
