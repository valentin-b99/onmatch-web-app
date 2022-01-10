/**
 * This is a test, this text is wrong!
 * We must remove it!
 */

describe('Navigation', () => {
  it('should navigate', () => {
    // Start from the index page
    cy.visit('/');
  });
});
