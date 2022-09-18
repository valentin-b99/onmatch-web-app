describe('Navigation', () => {
  it('should navigate', () => {
    cy.visit('/offers');
  });
});
  
describe('Test content', () => {
  it('should have proper topbar button text', () => {
    cy.visit('/offers');
    cy.contains('Créer une nouvelle offre');
  });

  it('should have proper french skillText', () => {
    cy.visit('/offers');
    cy.contains('Compétence requises');
  });
});
    