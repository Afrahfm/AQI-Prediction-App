import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import api from '../services/api';
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  healthSensitivity: string;
  ageGroup: string;
  conditions: string[];
  is_verified_admin?: boolean;
  can_toggle_role?: boolean;
  role: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  updateHealthProfile: (data: any) => Promise<void>;
  handleAuthSuccess: (token: string) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const formData = new URLSearchParams();
      formData.append('username', email);
      formData.append('password', password);

      const response = await api.post('/auth/login', formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      
      const { access_token } = response.data;
      await handleAuthSuccess(access_token);
    } catch (error) {
      console.error('Login error', error);
      throw error;
    }
  };

  const handleAuthSuccess = async (token: string) => {
    localStorage.setItem('token', token);
    
    // Fetch user profile
    const userResponse = await api.get('/auth/me');
    const userData = userResponse.data;
    
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const register = async (data: any) => {
    try {
      await api.post('/auth/register', {
        ...data,
        password: data.password || 'password123' // default if missing from form
      });
      
      await login(data.email, data.password || 'password123');
    } catch (error) {
      console.error('Register error', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateProfile = async (data: Partial<User>) => {
    try {
      if (!user) return;
      const updatedData = { ...user, ...data };
      const response = await api.put('/users/profile', updatedData);
      
      localStorage.setItem('user', JSON.stringify(response.data));
      setUser(response.data);
    } catch (error) {
      console.error('Update profile error', error);
      throw error;
    }
  };

  const updateHealthProfile = async (data: any) => {
    return updateProfile({
      healthSensitivity: data.healthSensitivity,
      ageGroup: data.ageGroup,
      conditions: data.conditions
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout, updateProfile, updateHealthProfile, handleAuthSuccess }}>
      {children}
    </AuthContext.Provider>
  );
};
