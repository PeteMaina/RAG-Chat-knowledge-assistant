import create from 'zustand';
import axios from 'axios';

interface User {
  id: number;
  email: string;
  created_at: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),

  login: async (email: string, password: string) => {
    try {
      const response = await axios.post('http://localhost:8000/auth/login', {
        username: email,
        password,
      });
      const { access_token } = response.data;
      localStorage.setItem('token', access_token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
      set({ token: access_token, isAuthenticated: true });
      await get().loadUser();
    } catch (error) {
      throw error;
    }
  },

  signup: async (email: string, password: string) => {
    try {
      const response = await axios.post('http://localhost:8000/auth/signup', {
        email,
        password,
      });
      const { access_token } = response.data;
      localStorage.setItem('token', access_token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
      set({ token: access_token, isAuthenticated: true });
      await get().loadUser();
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    set({ user: null, token: null, isAuthenticated: false });
  },

  loadUser: async () => {
    try {
      const response = await axios.get('http://localhost:8000/user/me');
      set({ user: response.data });
    } catch (error) {
      get().logout();
    }
  },
}));

export default useAuthStore;
