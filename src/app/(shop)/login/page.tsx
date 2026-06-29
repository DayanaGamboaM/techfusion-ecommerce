'use client';

import { useState } from 'react';
import Link         from 'next/link';
import { useForm }  from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormData } from '@/validations/auth.validations';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function CustomerLoginPage() {
  const { login, loginWithGoogle } = useAuth();
  const router                     = useRouter();
  const [error, setError]          = useState<string | null>(null);
  const [loading, setLoading]      = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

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
      await login(data.email, data.password);
      router.push('/');
    } catch {
      setError('Correo o contraseña incorrectos');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setGoogleLoading(true);
      setError(null);
      await loginWithGoogle();
      router.push('/');
    } catch {
      setError('Error al iniciar sesión con Google');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="card shadow-sm border-0 w-100" style={{ maxWidth: '420px' }}>
        <div className="card-body p-5">

          <div className="text-center mb-4">
            <h2 className="fw-bold mb-1">Bienvenido</h2>
            <p className="text-secondary small">Inicia sesión en tu cuenta</p>
          </div>

          {error && (
            <div className="alert alert-danger py-2 small">{error}</div>
          )}

          {/* Google */}
          <button
            onClick={handleGoogle}
            disabled={googleLoading}
            className="btn btn-outline-secondary w-100 mb-3 d-flex align-items-center justify-content-center gap-2"
          >
            {googleLoading ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              <span>🔵</span>
            )}
            Continuar con Google
          </button>

          <div className="d-flex align-items-center gap-2 mb-3">
            <hr className="flex-grow-1" />
            <small className="text-secondary">o</small>
            <hr className="flex-grow-1" />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">Correo</label>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="tu@correo.com"
              {...register('email')}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email.message}</div>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold small">Contraseña</label>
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
            className="btn btn-primary w-100 fw-semibold mb-3"
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              'Ingresar'
            )}
          </button>

          <div className="text-center">
            <small className="text-secondary">
              ¿No tienes cuenta?{' '}
              <Link href="/register" className="text-primary fw-semibold text-decoration-none">
                Regístrate
              </Link>
            </small>
          </div>

          <hr className="my-3" />

          <div className="text-center">
            <Link
              href="/auth/login"
              className="text-secondary small text-decoration-none"
            >
              Acceso administrativo
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}