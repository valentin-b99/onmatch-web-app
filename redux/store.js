import { createStore, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';
import { createWrapper } from 'next-redux-wrapper';

import reducers from './reducers';


const middleware = [thunk];

const composeEnhancers = process.browser ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose : compose;

const makeStore = () => createStore(reducers, composeEnhancers(applyMiddleware(...middleware)));

export default createWrapper(makeStore, { debug: process.env.DEBUG_REDUX === 'true' });
