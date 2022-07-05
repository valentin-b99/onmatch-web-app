import React from 'react';
import { mount } from '@cypress/react';

import OffersPage from 'components/pages/offers/offers';
import TopbarContent from 'components/pages/offers/topbarContent';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  id: 1,
  logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
  status: 'new',
  time: 'il y a 48 minutes',
  title: 'Développeur web fullstack',
  route: '#/1',
  companyName: 'Tales',
  city: 'Aix-en-Provence',
  description:
      'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',

  details: [
    { 
      id: 1,
      select: 'Séléction ',
      text: 'Type de Contrat', 
      content: [
        { value: 'cdd', label: 'CDD' },
        { value: 'cdi', label: 'CDI' },
        { value: 'stage', label: 'Stage' },
      ],
    },
    {
      id: 2,
      select: 'Séléction',
      text: 'Prise de poste', 
      content: [{ value: 'immédiate', label: 'Immédiate' }],
    },
    {
      id: 3,
      select: 'Séléction',
      text: 'Formation', 
      content: [{ value: 'bac+3', label: 'BAC+3' }],
    },
    {
      id: 4,
      select: 'Séléction',
      text: 'Expérience',  
      content: [{ value: 'dev-4y', label: 'Développement: 4ans' }],
    }, 
    {
      id: 5,
      select: 'Séléction',
      text: 'Salaire (en euros)', 
      content:
          [
            { value: '25K/30K-annuel', label: '25K/30K-annuel' },
            { value: '42K-annuel', label: '42K-annuel' },
            { value: '420K-annuel', label: '420K-annuel' },
          ],
    },
  ],
  skills: [
    { 
      id: '1',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 
      title: 'React',
    },
    { 
      id: '2',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 
      title: 'PHP' },
    { 
      id: '3',
      icon: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
      title: 'MySQL',
    },
    { 
      id: '4',
      icon: 'https://imgur.com/a/Nlid85z', 
      title: 'Git', 
      subtitle: '(bitbucket)', 
    },
  ],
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

describe('Tests the default props of Offers page', () => {
  describe('Tests of avatar', () => {
    it('Should have an rounded image', () => {
      mount(<OffersPage {...DEFAULT_PROPS} avatar={DEFAULT_PROPS.logo}/>);
      cy.get('div[class*="_avatar_"] > img')
        .should('have.attr', 'alt', DEFAULT_PROPS.companyName)
        .should('have.attr', 'src', DEFAULT_PROPS.logo)
        .should('have.css', 'border-radius', '50%');
    });
  });
  
  describe('Tests of name of the company', () => {
    it('Should contain a name ', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_name_"]').contains(DEFAULT_PROPS.companyName);
    });

    it('Should be bolder with a size of 18px ', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_name_"]')
        .should('have.css', 'font-size', '24px')
        .should('have.css', 'font-weight', '700');
    });
  });

  describe('Tests of city', () => {
    it('Should contain the name of the city', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_localisation_"]').contains(DEFAULT_PROPS.city);
    });

    it('Should be grey with a size of 14px ', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_localisation_"]')
        .should('have.css', 'font-size', '14px')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
    });
  });

  describe('Tests of title', () => {
    it('Should contain the title', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]').contains(DEFAULT_PROPS.title);
    });

    it('Should be bolder with a size of 16px ', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]')
        .should('have.css', 'font-size', '16px')
        .should('have.css', 'font-weight', '400');
    });
  });

  describe('Tests of description', () => {
    it('Should contain the description', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_description_"]').contains(DEFAULT_PROPS.description);
    });

    it('Should be grey with a size of 18px ', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_description_"]')
        .should('have.css', 'font-size', '18px')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
    });
  });

  describe('Tests of offers', () => {
    describe('Tests of text', () => {
      it('Should have text', () => {
        mount(<OffersPage {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_offer_"] > div[class*="_text_"]')
          .contains(DEFAULT_PROPS.details[0].text);
      });

      it('Should be bolder and of size 18px', () => {
        mount(<OffersPage {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_offer_"] > div[class*="_text_"]')
          .should('have.css', 'font-size', '18px')
          .should('have.css', 'font-weight', '700');
      });
    });

    describe('Tests of select', () => {
      it('Should have text', () => {
        mount(<OffersPage {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_dropdown_"] > div[class*="_dropdownBtn_"]')
          .contains('Select');
      });

      it('Should have a padding of 15px 20px', () => {
        mount(<OffersPage {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_dropdown_"] > div[class*="_dropdownBtn_"]')
          .should('have.css', 'padding', '15px 20px');
      });

      it('Should have a white background', () => {
        mount(<OffersPage {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_dropdown_"] > div[class*="_dropdownBtn_"]')
          .should('have.css', 'background-color', hexToRgb(Style.colorWhite));
      });

      describe('Tests of select list', () => {
        it('Should have a list of labels to select', () => {
          mount(<OffersPage {...DEFAULT_PROPS}/>);
          DEFAULT_PROPS.details[0].content.forEach(content => {
            cy.get('div[class*="_dropdownContent_"] > div[class*="_dropdownItem_"]')
              .contains(content.label);
          });
        });
      });
    });
  });

  describe('Tests of skills', () => {
    it('Text should have a skillText with a size of 16px', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_skillText_"]')
        .contains('Compétence requises')
        .should('have.css', 'font-size', '16px');
    });

    it('Should have an rounded image', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_skillCard_"] > div[class*="_icon_"]')
        .should('have.css', 'border-radius', '50%');
    });

    it('Each can have a title', () => {
      mount(<OffersPage {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.skills.forEach(skill => {
        cy.get('div[class*="title"]').contains(skill.title);
      });
    });
  });
});