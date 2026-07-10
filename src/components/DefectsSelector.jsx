import React from 'react';

export default function DefectsSelector({ defects, selectedDefects, onToggle }) {
  return (
    <div className="mt-4">
      <h5>Step 5: Defects</h5>
      <div className="d-flex flex-wrap gap-2">
        {defects.map((defect) => (
          <label key={defect.id} className="btn btn-outline-danger">
            <input
              type="checkbox"
              className="me-2"
              checked={selectedDefects.includes(defect.id)}
              onChange={() => onToggle(defect.id)}
            />
            {defect.defect_name}
          </label>
        ))}
      </div>
    </div>
  );
}
