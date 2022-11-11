module.exports = {
  locales: ['fr'],
  defaultLocale: 'fr',
  pages : {
    '*' : ['common', 'subscription', 'topbar'],
    '/login' : ['login'],
    '/register' : ['register'],
    '/applications' : ['applications'],
    '/applications/[id]' : ['applications'],
    '/offers' : ['offers'],
    '/messages' : ['messages'],
    '/discussion' : ['discussion'],
  },
};
