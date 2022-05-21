import { mount } from '@cypress/react';
import { hexToRgb } from 'utils/formatTools';

import MessageCard from 'components/messageCard/messageCard';
import Style from 'styles/_variables.module.scss';

const DEFAULT_PROPS = {
  avatar:'https://i.imgur.com/fttbGKi.png',
  name:'Emilie Rose',
  message:'Bonjour, merci beaucoup je suis très intéréssé par...',
  time:'Il y a 1 heure',
  status:'connected',
  link: '/doc/components/Card',
};

describe('Test the default props of MessageCard component', () => {
  it('Should have an image', () => {
    mount(
      <MessageCard {...DEFAULT_PROPS}/>
    );
    cy.get('img').should('have.attr', 'src', DEFAULT_PROPS.avatar);
  });

  it('Should have an a name, a message and a time stamp', () => {
    mount(
      <MessageCard {...DEFAULT_PROPS}/>
    );
    cy.get('div[class*="_messageName_"]').should('have.text', DEFAULT_PROPS.name);
    cy.get('div[class*="_messageContent_"]').should('have.text', DEFAULT_PROPS.message);
    cy.get('div[class*="_time_"]').should('have.text', DEFAULT_PROPS.time);
  });
});

describe('Test the default shape of MessageCard component', () => {
  it('Should have a "15-20" padding', () => {
    mount(<MessageCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '15px 20px');
  });

  it('Should have "lighter" shadow', () => {
    mount(<MessageCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_card_"]').should('have.css', 'box-shadow', `${Style['colorBlack-025']} 0px 2px 5px 0px`);
  });
});

describe('Test the "status" property of MessageCard component', () => {
  it('Should have the "connected" status', () => {
    mount(<MessageCard {...DEFAULT_PROPS} status="connected" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorGreen))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });

  it('Should have the "absent" status', () => {
    mount(<MessageCard {...DEFAULT_PROPS} status="absent" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorOrange))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });

  it('Should have the "busy" status', () => {
    mount(<MessageCard {...DEFAULT_PROPS} status="busy" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorRed))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });

  it('Should have the "disconnected" status', () => {
    mount(<MessageCard {...DEFAULT_PROPS} status="disconnected" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorGreyMiddle))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });
});

describe('Test the "link" property of MessageCard component', () => {
  it('Should have a link that can be access by clicking on the component', () => {
    mount(<MessageCard {...DEFAULT_PROPS}/>);
    cy.get('a').should('have.attr', 'href', DEFAULT_PROPS.link);
  });
});

// TODO : check property "link" => LinkWrapper => Link