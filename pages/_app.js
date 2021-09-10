import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import '../styles/globals.scss';

const App = ({ Component, pageProps }) => {
  const router = useRouter();
  const [previousPath, setPreviousPath] = useState(null);
  const [currentPath, setCurrentPath] = useState(null);

  useEffect(() => {
    setPreviousPath(currentPath);
    setCurrentPath(router.pathname);
  }, [router.pathname]);

  return (
    <Component {...pageProps} previousPath={previousPath} />
  );
};

export default App;
