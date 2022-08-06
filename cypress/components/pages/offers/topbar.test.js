import React from 'react';
import { mount } from '@cypress/react';

import TopbarContent from 'components/pages/offers/topbarContent';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
  title: 'Développeur web fullstack',
};

describe('Test the topbar of Offers page', () => {
  it('Should have the logo of the company', () => {
    mount(<TopbarContent {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_content_"] > img')
      .should('have.attr', 'alt', 'logo')
      .should('have.attr', 'src', DEFAULT_PROPS.logo);
  });

  it('Should have the name of the company', () => {
    mount(<TopbarContent {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_content_"] > div[class*="_title_"]')
      .contains(DEFAULT_PROPS.title);
  });

  it('Should have a blue button', () => {
    mount(<TopbarContent {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_wrapper_"] > button[class*="_button_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorBlue))
      .contains('Créer une nouvelle offre');
  });
});