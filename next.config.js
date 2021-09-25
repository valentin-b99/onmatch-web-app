/* eslint-disable no-param-reassign */

module.exports = {
  webpackDevMiddleware: config => {
    if (process.env.APP_ENV === 'local') {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
};
