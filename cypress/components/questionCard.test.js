import { mount } from '@cypress/react';

import QuestionCard from 'components/questionCard/questionCard';
import Style from 'styles/_variables.module.scss';

const DEFAULT_PROPS = {
  id: '1',
};

const unbSpace = '\xa0';
const child = 'Présentez vous brièvement.';

describe('Test the default props of QuestionCard component', () => {
  describe('Should have a title', () => {
    it('Should have the id as question number', () => {
      mount(<QuestionCard {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]').should('have.text', `Question${unbSpace}${DEFAULT_PROPS.id}:`);
    });

    it('Should have a size of 25px', () => {
      mount(<QuestionCard {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]').should('have.css', 'font-size', '25px');
    });

    it('Should be bold', () => {
      mount(<QuestionCard {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]').should('have.css', 'font-weight', '700');
    });
  });

  it('Should have the omi-play icon', () => {
    mount(<QuestionCard {...DEFAULT_PROPS}/>);
    cy.get('i[class*="omi-play"]').should('exist');
  });   
});

describe('Test the default shape of QuestionCard component', () => {
  it('Should have a "28-20" padding', () => {
    mount(<QuestionCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '28px 20px');
  });

  it('Should have "lighter" shadow', () => {
    mount(<QuestionCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_card_"]').should('have.css', 'box-shadow', `${Style['colorBlack-025']} 0px 2px 5px 0px`);
  });
});

describe('Test the question as child of QuestionCard component', () => {
  it('Should have given child as question text', () => {
    mount(
      <QuestionCard {...DEFAULT_PROPS}>
        {child}
      </QuestionCard>
    );
    cy.get('div[class*="_question_"]').should('have.text', child);
  });
});