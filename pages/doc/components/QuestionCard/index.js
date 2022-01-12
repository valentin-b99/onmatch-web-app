import DocQuestionCard from 'components/questionCard/questionCard';

const QuestionCard = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>

    <div style={{ margin: '50px 0' }}>
      <DocQuestionCard>
          Présentez vous brièvement.
      </DocQuestionCard>
    </div>

    <div style={{ margin: '50px 0' }}>
      <DocQuestionCard id="2" shadow="light">
          Présentez vous brièvement.
      </DocQuestionCard>
    </div>
  </div>
);

export default QuestionCard;
