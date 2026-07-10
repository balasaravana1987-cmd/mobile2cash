import React from 'react';

export default function QuestionsList({ questions, answers, onAnswer }) {
  return (
    <div className="mt-4">
      <h5>Step 4: Condition Questions</h5>
      {questions.map((question) => (
        <div key={question.id} className="border rounded p-3 mb-3">
          <p className="fw-semibold mb-2">{question.question}</p>
          <div className="d-flex gap-2 flex-wrap">
            {question.options.map((option) => (
              <button
                key={option.id}
                className={`btn btn-sm ${answers[question.id] === option.option_name ? 'btn-dark' : 'btn-outline-secondary'}`}
                onClick={() => onAnswer(question.id, option.option_name)}
              >
                {option.option_name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
