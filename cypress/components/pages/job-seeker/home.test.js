import React from 'react';
import { mount } from '@cypress/react';

import Home from 'components/pages/home/homePage';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  cards: [{
    companyName: 'AVISTO',
    city: 'Aix-en-Provence',
    avatar: 'https://www.avisto.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg',
    title: 'Développeur web full Stack',
    description: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
          + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
            + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, '
          + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
            + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
          + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',
    details: [
      {
        id: 1,
        text: 'Type de Contrat',
        label: 'CDD',
      },
      {
        id: 2,
        text: 'Prise de poste',
        label: 'Immédiate',
      },
      {
        id: 3,
        text: 'Formation',
        label: 'BAC+4',
      },
      {
        id: 4,
        text: 'Expérience',
        label: 'Développement Web: 1 an',
      },
      {
        id: 5,
        text: 'Salaire (en euros)',
        label: '25K/30K annuel',
      },
    ],
    skills: [
      {
        id: 1,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png',
        title: 'React',
      },
      {
        id: 2,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
        title: 'PHP',
      },
      {
        id: 3,
        icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
        title: 'Node',
      },
      {
        id: 4,
        icon: 'https://i.imgur.com/6hLcxfc.png',
        title: 'Anglais',
        subtitle: 'Courant',
      },
    ],
    buttonRoute: '#',
  }],
};

describe('Tests the default props of Home page', () => {
  describe('Tests of avatar', () => {
    it('Should have an rounded image', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('img')
        .should('have.attr', 'src', DEFAULT_PROPS.cards[0].avatar)
        .should('have.css', 'border-radius', '50%');
    });
  });

  describe('Tests of name of the company', () => {
    it('Should contain a name ', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_name_"]').contains(DEFAULT_PROPS.cards[0].companyName);
    });

    it('Should be bolder with a size of 18px ', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_name_"]')
        .should('have.css', 'font-size', '18px')
        .should('have.css', 'font-weight', '700');
    });
  });

  describe('Tests of city', () => {
    it('Should contain the name of the city', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_localisation_"]').contains(DEFAULT_PROPS.cards[0].city);
    });

    it('Should be grey with a size of 14px ', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_localisation_"]')
        .should('have.css', 'font-size', '14px')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
    });
  });

  describe('Tests of title', () => {
    it('Should contain the title', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]').contains(DEFAULT_PROPS.cards[0].title);
    });

    it('Should be bolder with a size of 18px ', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]')
        .should('have.css', 'font-size', '18px')
        .should('have.css', 'font-weight', '700');
    });
  });

  describe('Tests of description', () => {
    it('Should contain the description', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_description_"]').contains(DEFAULT_PROPS.cards[0].description);
    });

    it('Should be grey with a size of 13px ', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_description_"]')
        .should('have.css', 'font-size', '13px')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
    });
  });

  describe('Tests of details', () => {
    it('Text should have a size of 14px', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="detail"]').should('have.css', 'font-size', '14px');
    });

    it('Each should have the right text', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.cards[0].details.forEach(info => {
        cy.get('div[class*="text"]').contains(info.text);
      });
    });

    it('Each should have the right label', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.cards[0].details.forEach(info => {
        cy.get('div[class*="label"]').contains(info.label);
      });
    });

    it('Each should have the right text', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.cards[0].details.forEach(info => {
        cy.get('div[class*="text"]').contains(info.text);
      });
    });

    it('Each should have the right label', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.cards[0].details.forEach(info => {
        cy.get('div[class*="label"]').contains(info.label);
      });
    });
  });

  describe('Tests of skills', () => {
    it('Text should have a skillText with a size of 14px', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_skillText_"]')
        .contains('Compétence requises')
        .should('have.css', 'font-size', '14px');
    });

    it('Should have an rounded image', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_skillCard_"] > div[class*="_icon_"]')
        .should('have.css', 'border-radius', '50%');
    });

    it('Each can have a title', () => {
      mount(<Home {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.cards[0].skills.forEach(skill => {
        cy.get('div[class*="title"]').contains(skill.title);
      });
    });
  });

  describe('Tests of buttons', () => {
    describe('Test the resume button', () => {
      it('Should be blue', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_button_"] > a').should('have.css', 'background-color', hexToRgb(Style.colorBlue));
      });

      it('Should have text "Voir le CV"', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_button_"]').should('have.text', 'En savoir plus');
      });

      it('Should be small', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('div[class*="_button_"] > a').should('have.css', 'padding', '5px 30px');
      });
    });

    describe('Test the dislike button', () => {
      it('Should be red', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('button[class*="_thumbDown_"]').should('have.css', 'background-color', hexToRgb(Style.colorRed));
      });

      it('Should be medium', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('button[class*="_thumbDown_"]')
          .should('have.css', 'width', '64px')
          .should('have.css', 'height', '64px');
      });
    });

    describe('Test the super-like button', () => {
      it('Should be red', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('button[class*="_bgWhite_"]').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
      });

      it('Should be small', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('button[class*="_bgWhite_"]')
          .should('have.css', 'width', '42px')
          .should('have.css', 'height', '42px');
      });
    });

    describe('Test the like button', () => {
      it('Should be green', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('button[class*="_bgGreen_"]').should('have.css', 'background-color', hexToRgb(Style.colorGreen));
      });

      it('Should be medium', () => {
        mount(<Home {...DEFAULT_PROPS}/>);
        cy.get('button[class*="_bgGreen_"]')
          .should('have.css', 'width', '64px')
          .should('have.css', 'height', '64px');
      });
    });
  });
});
