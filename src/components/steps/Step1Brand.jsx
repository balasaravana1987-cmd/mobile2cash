import React from 'react';
import BrandSelector from '../BrandSelector';

export default function Step1Brand({ brands, selectedBrand, onSelect }) {
  return (
    <div>
      <h4 className="mb-3">Step 1: Select Brand</h4>
      <BrandSelector brands={brands} selectedBrand={selectedBrand} onSelect={onSelect} />
    </div>
  );
}
