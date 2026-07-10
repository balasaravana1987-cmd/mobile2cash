import React from 'react';

export default function BrandSelector({ brands, selectedBrand, onSelect }) {
  return (
    <div>
      <h5>Step 1: Brand</h5>
      <div className="d-flex flex-wrap gap-2">
        {brands.map((brand) => (
          <button
            key={brand.id}
            className={`btn btn-outline-primary ${selectedBrand === brand.id ? 'active' : ''}`}
            onClick={() => onSelect(brand.id)}
          >
            {brand.name}
          </button>
        ))}
      </div>
    </div>
  );
}
