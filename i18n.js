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
    '/newOffer' : ['newOffer'],
    '/settings' : ['settings'],
    '/confirmEmail' : ['confirmEmail'],
    '/cvtheque' : ['cvtheque'],
    '/cvtheque/[id]' : ['cvtheque'],
    '/messages' : ['messages'],
    '/messages/[id]' : ['messages'],
  },
};
