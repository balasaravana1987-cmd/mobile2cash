import React from 'react';
import DefectsSelector from '../DefectsSelector';

export default function Step5Defects({ defects, selectedDefects, onToggle }) {
  return (
    <div>
      <h4 className="mb-3">Step 5: Report Defects</h4>
      <DefectsSelector defects={defects} selectedDefects={selectedDefects} onToggle={onToggle} />
    </div>
  );
}
