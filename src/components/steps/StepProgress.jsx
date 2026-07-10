import React from 'react';

const stepLabels = [
  'Brand',
  'Model',
  'Variant',
  'Questions',
  'Defects',
];

export default function StepProgress({ currentStep }) {
  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        {stepLabels.map((label, index) => (
          <div key={label} className="text-center flex-fill">
            <div className={`badge rounded-pill py-2 px-3 ${currentStep === index + 1 ? 'bg-primary text-white' : 'bg-white text-muted border'}`}>
              Step {index + 1}
            </div>
            <div className="small mt-2 text-muted">{label}</div>
          </div>
        ))}
      </div>
      <div className="progress" style={{ height: '8px', borderRadius: '999px' }}>
        <div
          className="progress-bar rounded-pill"
          role="progressbar"
          style={{ width: `${((currentStep - 1) / (stepLabels.length - 1)) * 100}%` }}
          aria-valuenow={currentStep}
          aria-valuemin="1"
          aria-valuemax={stepLabels.length}
        />
      </div>
    </div>
  );
}
