import React from 'react';

export default function ResultDisplay({ result }) {
  if (!result) return null;

  return (
    <div className="alert alert-success mt-4">
      <h4>Estimated Offer: ₹{result.final_price}</h4>
      <p className="mb-1">Base Price: ₹{result.breakdown.base_price}</p>
      <p className="mb-1">Question Deduction: -₹{result.breakdown.question_deduction}</p>
      <p className="mb-0">Defect Deduction: -₹{result.breakdown.defect_deduction}</p>
    </div>
  );
}
