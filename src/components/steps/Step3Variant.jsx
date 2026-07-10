import React from 'react';
import VariantSelector from '../VariantSelector';

export default function Step3Variant({ variants, selectedVariant, onSelect }) {
  return (
    <div>
      <h4 className="mb-3">Step 3: Pick Variant</h4>
      <VariantSelector variants={variants} selectedVariant={selectedVariant} onSelect={onSelect} />
    </div>
  );
}
