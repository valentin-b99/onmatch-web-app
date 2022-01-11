import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { load as loadUser } from './user/actions';

const DataFetcher = ({ children }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (!process.browser) return;
        dispatch(loadUser());
    }, []);

    return children;
};

export default DataFetcher;