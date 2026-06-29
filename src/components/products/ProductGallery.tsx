'use client';

import { useState } from 'react';

interface ProductGalleryProps {
  images: string[];
  name:   string;
}

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  if (images.length === 0) {
    return (
      <div
        className="bg-light rounded-4 d-flex align-items-center justify-content-center"
        style={{ height: '400px' }}
      >
        <span style={{ fontSize: '6rem' }}>📦</span>
      </div>
    );
  }

  return (
    <div>
      {/* Imagen principal */}
      <div
        className="bg-light rounded-4 d-flex align-items-center justify-content-center mb-3 overflow-hidden"
        style={{ height: '400px' }}
      >
        <img
          src={images[selected]}
          alt={name}
          className="img-fluid"
          style={{ maxHeight: '380px', objectFit: 'contain' }}
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="d-flex gap-2 flex-wrap">
          {images.map((url, index) => (
            <button
              key={url}
              onClick={() => setSelected(index)}
              className={`btn p-0 border rounded-3 overflow-hidden ${
                selected === index ? 'border-primary border-2' : 'border-secondary'
              }`}
              style={{ width: '72px', height: '72px' }}
            >
              <img
                src={url}
                alt={`${name} ${index + 1}`}
                className="w-100 h-100"
                style={{ objectFit: 'cover' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}