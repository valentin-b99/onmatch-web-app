import React from 'react';
import { mount } from '@cypress/react';

import OnMatchSubscriptionCard from 'components/onMatchSubscriptionCard/onMatchSubscriptionCard';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

describe('Test the props of standard OnMatchSubscriptionCard', () => {
  it('Should have "OnMatch" + bold formula as title.', () => {
    mount(<OnMatchSubscriptionCard formule="standard"/>);
    cy.get('span[class*="_title_"]').should('exist');
    cy.get('span[class*="_formule_"]').should('have.css', 'font-weight', '700');
  });

  it('Should have a text body', () => {
    mount(<OnMatchSubscriptionCard formule="standard"/>);
    cy.get('div[class*="_body_"]')
      .should('have.css', 'font-size', '14px');
  });

  it('Should have black borders', () => {
    mount(<OnMatchSubscriptionCard formule="standard"/>);
    cy.get('div[class*="_border_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlack));
  });
});

describe('Test the props of blue OnMatchSubscriptionCard', () => {
  it('Should have "OnMatch" + bold formula as title.', () => {
    mount(<OnMatchSubscriptionCard formule="blue"/>);
    cy.get('span[class*="_title_"]').should('exist');
    cy.get('span[class*="_formule_"]').should('have.css', 'font-weight', '700');
  });

  it('Should have a text body', () => {
    mount(<OnMatchSubscriptionCard formule="blue"/>);
    cy.get('div[class*="_body_"]')
      .should('have.css', 'font-size', '14px');
  });

  it('Should have blue borders', () => {
    mount(<OnMatchSubscriptionCard formule="blue"/>);
    cy.get('div[class*="_border_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlue));
  });
});

describe('Test the props of diamant OnMatchSubscriptionCard', () => {
  it('Should have "OnMatch" + bold formula as title.', () => {
    mount(<OnMatchSubscriptionCard formule="diamant"/>);
    cy.get('span[class*="_title_"]').should('exist');
    cy.get('span[class*="_formule_"]').should('have.css', 'font-weight', '700');
  });

  it('Should have a text body', () => {
    mount(<OnMatchSubscriptionCard formule="blue"/>);
    cy.get('div[class*="_body_"]')
      .should('have.css', 'font-size', '14px');
  });

  it('Should have blue light borders', () => {
    mount(<OnMatchSubscriptionCard formule="diamant"/>);
    cy.get('div[class*="_border_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlueLight));
  });
});
