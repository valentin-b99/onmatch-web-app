import QuestionCard from 'components/questionCard/questionCard';

const QuestionCardDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>

    <div style={{ margin: '50px 0' }}>
      <QuestionCard id="1">
        Présentez vous brièvement.
      </QuestionCard>
    </div>

    <div style={{ margin: '50px 0' }}>
      <QuestionCard id="2" shadow="light">
        Présentez vous brièvement. Lalalala this is so loooooonnnng ! :D
      </QuestionCard>
    </div>
  </div>
);

export default QuestionCardDoc;
