import React from 'react';
import ModelSelector from '../ModelSelector';

export default function Step2Model({ models, selectedModel, onSelect }) {
  return (
    <div>
      <h4 className="mb-3">Step 2: Choose Model</h4>
      <ModelSelector models={models} selectedModel={selectedModel} onSelect={onSelect} />
    </div>
  );
}
