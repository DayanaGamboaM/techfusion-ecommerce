'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormData } from '@/validations/auth.validations';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';

export default function LoginPage() {
  const { login } = useAuth();
  const { loginAdmin } = useAuth();
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  
  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      setError(null);
      await loginAdmin(data.email, data.password);
    } catch (err) {
      setError('Correo o contraseña incorrectos');
      setLoading(false);
    }
  };
  

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-sm border-0 w-100" style={{ maxWidth: '420px' }}>
        <div className="card-body p-5">

          {/* Logo */}
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">TechFusion</h2>
            <p className="text-secondary small">Panel Administrativo</p>
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-danger py-2 small" role="alert">
              {error}
            </div>
          )}

          {/* Formulario */}
          <div>
            <div className="mb-3">
              <label className="form-label fw-semibold small">
                Correo electrónico
              </label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                placeholder="admin@techfusion.com"
                {...register('email')}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email.message}</div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold small">
                Contraseña
              </label>
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                placeholder="••••••••"
                {...register('password')}
              />
              {errors.password && (
                <div className="invalid-feedback">{errors.password.message}</div>
              )}
            </div>

            <button
              onClick={handleSubmit(onSubmit)}
              disabled={loading}
              className="btn btn-primary w-100 fw-semibold"
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Ingresando...
                </>
              ) : (
                'Ingresar'
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}