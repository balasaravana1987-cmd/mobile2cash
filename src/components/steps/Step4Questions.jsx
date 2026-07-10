import React from 'react';
import QuestionsList from '../QuestionsList';

export default function Step4Questions({ questions, answers, onAnswer }) {
  return (
    <div>
      <h4 className="mb-3">Step 4: Condition Questions</h4>
      <QuestionsList questions={questions} answers={answers} onAnswer={onAnswer} />
    </div>
  );
}
