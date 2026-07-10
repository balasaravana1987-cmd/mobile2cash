import React from 'react';

export default function ModelSelector({ models, selectedModel, onSelect }) {
  return (
    <div>
      <h5>Step 2: Model</h5>
      <select
        className="form-select"
        value={selectedModel || ''}
        onChange={(e) => onSelect(Number(e.target.value))}
        disabled={!models.length}
      >
        <option value="">Choose model</option>
        {models.map((model) => (
          <option key={model.id} value={model.id}>
            {model.model_name}
          </option>
        ))}
      </select>
    </div>
  );
}
