import React from 'react';

import { mount } from '@cypress/react';
import { hexToRgb } from 'utils/formatTools';

import Style from 'styles/_variables.module.scss';
import SkillCard from 'components/skillCard/skillCard';

const DEFAULT_PROPS = {
  img: 'https://i.imgur.com/6hLcxfc.png',
};

const ENTITLED_PROPS = {
  img: 'https://i.imgur.com/6hLcxfc.png',
  title: 'Anglais',
};

const SUBTITLED_PROPS = {
  img: 'https://i.imgur.com/6hLcxfc.png',
  title: 'Anglais',
  subtitle: '(courant)',
};

describe('Test the default props of SkillCard component', () => {
  it('Should have a image with a blue border', () => {
    mount(<SkillCard {...DEFAULT_PROPS} />);
    cy.get('div[class*="_icon_"]')
      .should('have.css', 'backgroundImage', `url("${DEFAULT_PROPS.img}")`)
      .should('have.css', 'border-color', hexToRgb(Style.colorBlueLight));
  });
});

describe('Test the default props of SkillCard component', () => {
  it('Should have a text in bold as title', () => {
    mount(<SkillCard {...ENTITLED_PROPS} />);
    cy.get('div[class*="_icon_"]').should('have.css', 'backgroundImage', `url("${ENTITLED_PROPS.img}")`);
    cy.get('div[class*="_title_"]').contains(ENTITLED_PROPS.title)
      .should('have.css', 'color', hexToRgb(Style.colorBlack));
  });
});

describe('Test the default props of SkillCard component', () => {
  it('Should have a subtitle', () => {
    mount(<SkillCard {...SUBTITLED_PROPS} />);
    cy.get('div[class*="_icon_"]').should('have.css', 'backgroundImage', `url("${SUBTITLED_PROPS.img}")`);
    cy.get('div[class*="_title_"]').contains(SUBTITLED_PROPS.title);
    cy.get('div[class*="_subtitle_"]').contains(SUBTITLED_PROPS.subtitle)
      .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
  });
});

describe('Test the size props of SkillCard component', () => {
  it('Should have a "small" size', () => {
    mount(<SkillCard {...DEFAULT_PROPS} size="small"/>);
    cy.get('div[class*="_skillCard_"]').invoke('outerWidth').should('be.greaterThan', 27).should('be.lessThan', 31);
    cy.get('div[class*="_skillCard_"]').invoke('outerHeight').should('be.greaterThan', 27).should('be.lessThan', 31);
  });
});

