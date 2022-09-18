describe('Navigation', () => {
  it('should visit applications page', () => {
    cy.visit('/doc/components/OnMatchSubcriptionCard');
  });
});
    
describe('Test content', () => {
  it('should have proper offer', () => {
    cy.visit('/doc/components/OnMatchSubcriptionCard');
    cy.contains('1 semaine d’accés à notre CVTchèque !');
    cy.contains('1 mois de CVThèque + annonces boostées !');
    cy.contains('6 mois de CVThèque + annonces boostées !');
  });
});
      