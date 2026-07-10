import React from 'react';

export default function VariantSelector({ variants, selectedVariant, onSelect }) {
  return (
    <div>
      <h5>Step 3: Variant</h5>
      <select
        className="form-select"
        value={selectedVariant || ''}
        onChange={(e) => onSelect(Number(e.target.value))}
        disabled={!variants.length}
      >
        <option value="">Choose variant</option>
        {variants.map((variant) => (
          <option key={variant.id} value={variant.id}>
            {variant.storage} • ₹{variant.base_price}
          </option>
        ))}
      </select>
    </div>
  );
}
