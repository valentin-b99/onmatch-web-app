import React from 'react';
import { mount } from '@cypress/react';

import OnMatchSubscriptionCard from 'components/onMatchSubscriptionCard/onMatchSubscriptionCard';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const FORMULE_NAME_MAPPING = {
  standard: 'Standard',
  blue: 'Blue',
  diamant: 'Diamond',
};

const FORMULE_DESCRIPTION_MAPPING = {
  standard: '1 semaine d’accés à notre CVTchèque !',
  blue: '1 mois de CVThèque + annonces boostées !',
  diamant: '6 mois de CVThèque + annonces boostées !',
};

describe('Test the props of standard onMatchSubscriptionCard', () => {
  it('Should have "OnMatch" + bold formula as title.', () => {
    mount(<onMatchSubscriptionCard formule="standard"/>);
    cy.get('span[class*="_title_"]').contains(`OnMatch ${FORMULE_NAME_MAPPING.standard}`);
    cy.get('span[class*="_formule_"]').should('have.css', 'font-weight', '700');
  });

  it('Should have a text body', () => {
    mount(<onMatchSubscriptionCard formule="standard"/>);
    cy.get('div[class*="_body_"]')
      .contains(FORMULE_DESCRIPTION_MAPPING.standard)
      .should('have.css', 'font-size', '14px');
  });

  it('Should have black borders', () => {
    mount(<onMatchSubscriptionCard formule="standard"/>);
    cy.get('div[class*="_border_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlack));
  });
});

describe('Test the props of blue onMatchSubscriptionCard', () => {
  it('Should have "OnMatch" + bold formula as title.', () => {
    mount(<onMatchSubscriptionCard formule="blue"/>);
    cy.get('span[class*="_title_"]').contains(`OnMatch ${FORMULE_NAME_MAPPING.blue}`);
    cy.get('span[class*="_formule_"]').should('have.css', 'font-weight', '700');
  });

  it('Should have a text body', () => {
    mount(<OnMatchSubscriptionCard formule="blue"/>);
    cy.get('div[class*="_body_"]')
      .contains(FORMULE_DESCRIPTION_MAPPING.blue)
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
    cy.get('span[class*="_title_"]').contains(`OnMatch ${FORMULE_NAME_MAPPING.diamant}`);
    cy.get('span[class*="_formule_"]').should('have.css', 'font-weight', '700');
  });

  it('Should have a text body', () => {
    mount(<OnMatchSubscriptionCard formule="diamant"/>); 
    cy.get('div[class*="_body_"]')
      .contains(FORMULE_DESCRIPTION_MAPPING.diamant);
  });

  it('Should have blue light borders', () => {
    mount(<OnMatchSubscriptionCard formule="diamant"/>);
    cy.get('div[class*="_border_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlueLight));
  });
});
