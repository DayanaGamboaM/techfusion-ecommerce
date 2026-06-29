import { useAuthStore }  from '@/store/auth.store';
import { authService }   from '@/services/firebase/auth.service';
import { useRouter }     from 'next/navigation';

export function useAuth() {
  const { user, profile, loading } = useAuthStore();
  const router = useRouter();

  const login = async (email: string, password: string) => {
    await authService.login(email, password);
  };

  const loginWithGoogle = async () => {
    await authService.loginWithGoogle();
  };

  const register = async (email: string, password: string, name: string) => {
    await authService.register(email, password, name);
  };

  const logout = async () => {
    await authService.logout();
    router.push('/');
  };

const loginAdmin = async (email: string, password: string) => {
    await authService.login(email, password);
    router.push('/admin/dashboard');
  };

  return {
    user,
    profile,
    loading,
    isAuthenticated: !!user,
    isAdmin:         profile?.role === 'admin',
    login,
    loginWithGoogle,
    register,
    loginAdmin,
    logout,
  };
}