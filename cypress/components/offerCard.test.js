import React from 'react';
import { mount } from '@cypress/react';

import OfferCard from 'components/offerCard/offerCard';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
  status: 'new',
  time: 'il y a 48 minutes',
  title: 'Développeur web fullstack',
  route: '/doc/components/Avatar',
};

describe('Test the image on the OfferCard component', () => {
  it('Should have a logo and "logo" and alternative text', () => {
    mount(<OfferCard {...DEFAULT_PROPS}/>);
    cy.get('img')
      .should('have.attr', 'src', DEFAULT_PROPS.logo)
      .should('have.attr', 'alt', 'logo');
    cy.get('img').invoke('outerWidth').should('eq', 134);
  });
});

describe('Test the status of the OfferCard', () => {
  it('Should have a "new" status displaying a green "Nouvelle offre"', () => {
    mount(<OfferCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_statusNew_"').should('have.css', 'color', hexToRgb(Style.colorGreen));
    cy.get('div[class*="_statusNew_"').contains('Nouvelle offre');
  });

  it('Should have a "current" status displaying a orange "Offre en cours"', () => {
    mount(<OfferCard {...DEFAULT_PROPS} status="current"/>);

    cy.get('div[class*="_statusCurrent_"').should('have.css', 'color', hexToRgb(Style.colorOrange));
    cy.get('div[class*="_statusCurrent_"').contains('Offre en cours');
  });

  it('Should have a last status displaying a red "Offre cloturée"', () => {
    mount(<OfferCard {...DEFAULT_PROPS} status="expired"/>);
    cy.get('div[class*="_statusExpired_"').should('have.css', 'color', hexToRgb(Style.colorRed));
    cy.get('div[class*="_statusExpired_"').contains('Offre cloturée');
  });
});

describe('Test the timestamp on the OfferCard component', () => {
  it('Should have a time stamp', () => {
    mount(<OfferCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_offerCardTime_"]')
      .contains(DEFAULT_PROPS.time)
      .should('have.css', 'color', hexToRgb(Style.colorDarkGrey));
  });
});

describe('Test the title on the OfferCard component', () => {
  it('Should have a time stamp', () => {
    mount(<OfferCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_offerCardTitle_"]')
      .contains(DEFAULT_PROPS.title)
      .should('have.css', 'color', hexToRgb(Style.colorDarkGrey));
  });
});

describe('Test the route of the OfferCard component', () => {
  it('Should have a link', () => {
    mount(<OfferCard {...DEFAULT_PROPS}/>);
    cy.get('a').should('have.attr', 'href', DEFAULT_PROPS.route);
  });
});
