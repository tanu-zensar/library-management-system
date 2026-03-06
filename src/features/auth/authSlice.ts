import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  user: string | null;
  role: 'admin' | 'user' | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: "Tanu",
  role: "admin",
  isAuthenticated: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ user: string; role: 'admin' | 'user' }>) => {
      state.user = action.payload.user;
      state.role = action.payload.role;
      state.isAuthenticated = true;
      localStorage.setItem('auth', JSON.stringify(state));
    },
    logout: (state) => {
      state.user = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.removeItem('auth');
    },
    loadSession: (state) => {
      const saved = localStorage.getItem('auth');
      if (saved) {
        const parsed = JSON.parse(saved);
        state.user = parsed.user;
        state.role = parsed.role;
        state.isAuthenticated = parsed.isAuthenticated;
      }
    },
  },
});

export const { login, logout, loadSession } = authSlice.actions;
export default authSlice.reducer;
