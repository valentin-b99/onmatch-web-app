module.exports = {
  locales: ['fr'],
  defaultLocale: 'fr',
  pages : {
    '*' : ['common', 'subscription', 'topbar'],
    '/login' : ['login'],
    '/register' : ['register'],
    '/applications' : ['applications'],
    '/applications/[id]' : ['applications'],
    '/offers' : ['offers', 'applications'],
    '/settings' : ['settings'],
    '/cvtheque' : ['cvtheque'],
    '/cvtheque/[id]' : ['cvtheque'],
    '/messages' : ['messages'],
    '/discussion' : ['discussion'],
  },
};
