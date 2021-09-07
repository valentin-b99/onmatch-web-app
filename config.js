const mergeDeepRight = require('ramda/src/mergeDeepRight');

const config = {
  default: {
    host: 'http://localhost:3000/',
    apiURL: '...',
    sentry: {
      dsn: '...',
      org: '...',
      project: '...',
      authToken: '...',
    },
  },
  prod: {
    host: '...',
    apiURL: '...',
  },
  dev: {
    host: '...',
    apiURL: '...',
  },
};

const branch = process.env.APP_ENV in config ? process.env.APP_ENV : 'default';

module.exports = mergeDeepRight(config.default, config[branch]);
