'use client';

import { useState, useRef } from 'react';
import { cloudinaryService } from '@/services/firebase/cloudinary.service';

interface ImageUploaderProps {
  images:   string[];
  onChange: (images: string[]) => void;
}

export default function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError]         = useState<string | null>(null);
  const inputRef                  = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    // Validar tamaño máximo 5MB por imagen
    const oversized = files.filter((f) => f.size > 5 * 1024 * 1024);
    if (oversized.length > 0) {
      setError('Cada imagen debe pesar menos de 5MB');
      return;
    }

    try {
      setUploading(true);
      setError(null);
      const urls = await cloudinaryService.uploadMultiple(files);
      onChange([...images, ...urls]);
    } catch (err) {
      setError('Error al subir las imágenes. Intenta de nuevo.');
      console.error(err);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleRemove = (url: string) => {
    onChange(images.filter((img) => img !== url));
  };

  const handleMoveLeft = (index: number) => {
    if (index === 0) return;
    const updated = [...images];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    onChange(updated);
  };

  const handleMoveRight = (index: number) => {
    if (index === images.length - 1) return;
    const updated = [...images];
    [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]];
    onChange(updated);
  };

  return (
    <div>
      <label className="form-label fw-semibold small">
        Imágenes del producto
      </label>

      {/* Área de subida */}
      <div
        onClick={() => inputRef.current?.click()}
        className="border border-dashed rounded-3 d-flex flex-column align-items-center justify-content-center p-4 mb-3"
        style={{ cursor: uploading ? 'not-allowed' : 'pointer', minHeight: '120px', borderColor: '#dee2e6' }}
      >
        {uploading ? (
          <>
            <div className="spinner-border text-primary mb-2" />
            <small className="text-secondary">Subiendo imágenes...</small>
          </>
        ) : (
          <>
            <span style={{ fontSize: '2rem' }}>📁</span>
            <small className="text-secondary mt-1">
              Clic para seleccionar imágenes
            </small>
            <small className="text-secondary">
              PNG, JPG, WEBP — máx 5MB por imagen
            </small>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="d-none"
        onChange={handleFileChange}
        disabled={uploading}
      />

      {/* Error */}
      {error && (
        <div className="alert alert-danger py-2 small mb-3">{error}</div>
      )}

      {/* Preview de imágenes */}
      {images.length > 0 && (
        <div className="row g-2">
          {images.map((url, index) => (
            <div key={url} className="col-6 col-md-4 col-lg-3">
              <div className="position-relative border rounded-3 overflow-hidden bg-light">

                {/* Badge principal */}
                {index === 0 && (
                  <span className="position-absolute top-0 start-0 m-1 badge bg-primary" style={{ fontSize: '10px' }}>
                    Principal
                  </span>
                )}

                {/* Imagen */}
                <img
                  src={url}
                  alt={`Imagen ${index + 1}`}
                  className="w-100"
                  style={{ height: '100px', objectFit: 'cover' }}
                />

                {/* Acciones */}
                <div className="d-flex justify-content-between align-items-center p-1 bg-white border-top">
                  <div className="d-flex gap-1">
                    <button
                      type="button"
                      onClick={() => handleMoveLeft(index)}
                      disabled={index === 0}
                      className="btn btn-outline-secondary btn-sm py-0 px-1"
                      title="Mover izquierda"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveRight(index)}
                      disabled={index === images.length - 1}
                      className="btn btn-outline-secondary btn-sm py-0 px-1"
                      title="Mover derecha"
                    >
                      →
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(url)}
                    className="btn btn-outline-danger btn-sm py-0 px-1"
                    title="Eliminar"
                  >
                    ✕
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <small className="text-secondary">
          La primera imagen es la principal. Usa las flechas para reordenar.
        </small>
      )}
    </div>
  );
}