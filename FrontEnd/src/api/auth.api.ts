import { apiClient } from './client';

export interface UserResponse {
  id: string;
  username: string;
  email: string;
}

export interface AuthResponse {
  user: UserResponse;
  token: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface UpdateUsernamePayload {
  username: string;
}

export interface UpdateEmailPayload {
  email: string;
}

export interface UpdatePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export const authApi = {
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', payload);
    return response.data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', payload);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },
};

export const userApi = {
  getProfile: async (): Promise<UserResponse> => {
    const response = await apiClient.get<UserResponse>('/users/me');
    return response.data;
  },

  updateUsername: async (payload: UpdateUsernamePayload): Promise<UserResponse> => {
    const response = await apiClient.patch<UserResponse>('/users/me/username', payload);
    return response.data;
  },

  updateEmail: async (payload: UpdateEmailPayload): Promise<UserResponse> => {
    const response = await apiClient.patch<UserResponse>('/users/me/email', payload);
    return response.data;
  },

  updatePassword: async (payload: UpdatePasswordPayload): Promise<{ message: string }> => {
    const response = await apiClient.patch<{ message: string }>('/users/me/password', payload);
    return response.data;
  },
};
