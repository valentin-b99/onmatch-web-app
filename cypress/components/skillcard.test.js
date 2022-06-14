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

const CONTENT_PROPS = {
  content: 'img not avaible.',
};

describe('Test the default props of SkillCard component', () => {
  it('Should have an image', () => {
    mount(<SkillCard {...DEFAULT_PROPS} />);
    cy.get('div[class*="_icon_"]')
      .should('have.css', 'backgroundImage', `url("${DEFAULT_PROPS.img}")`);
  });
  it('Should have a blue border', () => {
    mount(<SkillCard {...DEFAULT_PROPS} />);
    cy.get('div[class*="_icon_"]')
      .should('have.css', 'border', `1px solid ${hexToRgb(Style.colorBlueLight)}`);
  });
  it('Should be round of have 52px of width', () => {
    mount(<SkillCard {...DEFAULT_PROPS} />);
    cy.get('div[class*="_icon_"]')
      .should('have.css', 'border-radius', '50%')
      .should('have.css', 'width', '52px');
  });
  it('Should have a width of 66px', () => {
    mount(<SkillCard {...DEFAULT_PROPS} />);
    cy.get('div[class*="_skillCard_"]').invoke('outerWidth').should('eq', 66);
  });

  it('Shouldnt\'t have title nor subtitle', () => {
    mount(<SkillCard {...DEFAULT_PROPS} />);
    cy.get('div[class*="_texts_"]').should('have.value', '');
    cy.get('div[class*="_texts_"]').should('have.value', '');
  });
});

describe('Test the title and subtitle props of SkillCard component', () => {
  it('Should have a text as title', () => {
    mount(<SkillCard {...ENTITLED_PROPS} />);
    cy.get('div[class*="_title_"]').contains(ENTITLED_PROPS.title);
  });

  it('Should black, bold and have size of 12px', () => {
    mount(<SkillCard {...ENTITLED_PROPS} />);
    cy.get('div[class*="_title_"]')
      .contains(ENTITLED_PROPS.title)
      .should('have.css', 'color', hexToRgb(Style.colorBlack))
      .should('have.css', 'font-size', '12px');
  });

  it('Should have a text as subtitle', () => {
    mount(<SkillCard {...SUBTITLED_PROPS} />);
    cy.get('div[class*="_subtitle_"]').contains(SUBTITLED_PROPS.subtitle);
  });

  it('Should be grey and have size of 10px', () => {
    mount(<SkillCard {...SUBTITLED_PROPS} />);
    cy.get('div[class*="_subtitle_"]')
      .contains(SUBTITLED_PROPS.subtitle)
      .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle))
      .should('have.css', 'font-size', '10px');
  });
});

describe('Test the size props of SkillCard component', () => {
  it('Should have a "large" size', () => {
    mount(<SkillCard {...DEFAULT_PROPS} />);
    cy.get('div[class*="_skillCard_"]').invoke('outerWidth').should('eq', 66);
  });

  it('Should have a "small" size', () => {
    mount(<SkillCard {...DEFAULT_PROPS} size="small" />);
    cy.get('div[class*="_skillCard_"]')
      .should('have.css', 'max-width', '28px');
    cy.get('div[class*="_icon_"]')
      .should('have.css', 'width', '28px')
      .should('have.css', 'height', '28px');
  });
});

describe('Test the content prop of SkillCard component', () => {
  it('Should have content of img', () => {
    mount(<SkillCard {...CONTENT_PROPS}/>);
    cy.get('div[class*="_icon_"]')
      .should('have.text', CONTENT_PROPS.content)
      .should('have.css', 'font-size', '12px')
      .should('have.css', 'color', hexToRgb(Style.colorDarkGrey));
  });
});