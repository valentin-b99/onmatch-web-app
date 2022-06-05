import React from 'react';

import { mount } from '@cypress/react';
import { hexToRgb } from 'utils/formatTools';

import Card from 'components/card/card';
import Style from 'styles/_variables.module.scss';

describe('Test the default props of Card component', () => {
  it('Should have a white background', () => {
    mount(<Card />);
    cy.get('div[class*="_card_"]').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
  });

  it('Should have a light shadow', () => {
    mount(<Card />);
    cy.get('div[class*="_card_"]').should('have.css', 'box-shadow', `${Style['colorBlack-05']} 0px 2px 5px 0px`);
  });

  it('Should have lightly-rounded borders ', () => {
    mount(<Card />);
    cy.get('div[class*="_card_"]').should('have.css', 'border-radius', '5px');
  });

  it('Should have a 9-12 padding', () => {
    mount(<Card />);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '9px 12px');
  });
});

describe('Test the border props of Card component', () => {
  it('Should have "black" borders', () => {
    mount(<Card border="black"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlack));
  });

  it('Should have "blue" borders', () => {
    mount(<Card border="blue"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlue));
  });

  it('Should have "blue light" borders', () => {
    mount(<Card border="blueLight"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlueLight));
  });
});

describe('Test the shadow props of Card component', () => {
  it('Should have "lighter" shadow', () => {
    mount(<Card shadow="lighter"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'box-shadow', `${Style['colorBlack-025']} 0px 2px 5px 0px`);
  });

  it('Should have "strong" shadow', () => {
    mount(<Card shadow="strong"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'box-shadow', `${Style['colorBlack-05']} 0px 5px 25px 0px`);
  });
});

describe('Test the padding props of Card component', () => {
  it('Should have no padding', () => {
    mount(<Card padding="0"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '0px');
  });

  it('Should have a "12-14" padding', () => {
    mount(<Card padding="12-14"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '12px 14px');
  });

  it('Should have a "15-20" padding', () => {
    mount(<Card padding="15-20"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '15px 20px');
  });

  it('Should have a "28-20" padding', () => {
    mount(<Card padding="28-20"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '28px 20px');
  });

  it('Should have a "28-28" padding', () => {
    mount(<Card padding="28-28"/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '28px');
  });
});