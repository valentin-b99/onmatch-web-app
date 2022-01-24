import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import storeWrapper from 'redux/store';
import DataFetcher from 'redux/DataFetcher';
import 'styles/globals.scss';

const App = ({ Component, pageProps }) => {
  const router = useRouter();
  const [previousPath, setPreviousPath] = useState(null);
  const [currentPath, setCurrentPath] = useState(null);

  useEffect(() => {
    setPreviousPath(currentPath);
    setCurrentPath(router.pathname);
  }, [router.pathname]);

  return (
    <DataFetcher>
      <Component {...pageProps} previousPath={previousPath} />
    </DataFetcher>
  );
};

export default storeWrapper.withRedux(App);
