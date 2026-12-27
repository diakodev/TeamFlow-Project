import { authApi, userApi } from '../api/auth.api';
import type { RegisterPayload, LoginPayload, UpdateUsernamePayload, UpdateEmailPayload, UpdatePasswordPayload } from '../api/auth.api';

export const authService = {
  register: async (payload: RegisterPayload) => {
    const trimmedPayload = {
      username: payload.username.trim(),
      email: payload.email.trim(),
      password: payload.password,
    };
    const res = await authApi.register(trimmedPayload);
    localStorage.setItem('teamflow_token', res.token);
    return res;
  },

  login: async (payload: LoginPayload) => {
    const trimmedPayload = {
      identifier: payload.identifier.trim(),
      password: payload.password,
    };
    const res = await authApi.login(trimmedPayload);
    localStorage.setItem('teamflow_token', res.token);
    return res;
  },

  logout: async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore network error on logout
    } finally {
      localStorage.removeItem('teamflow_token');
    }
  },

  getToken: (): string | null => {
    return localStorage.getItem('teamflow_token');
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('teamflow_token');
  },
};

export const userService = {
  getProfile: () => userApi.getProfile(),
  updateUsername: (payload: UpdateUsernamePayload) =>
    userApi.updateUsername({ username: payload.username.trim() }),
  updateEmail: (payload: UpdateEmailPayload) =>
    userApi.updateEmail({ email: payload.email.trim() }),
  updatePassword: (payload: UpdatePasswordPayload) =>
    userApi.updatePassword(payload),
};
