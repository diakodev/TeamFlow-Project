import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService, userService } from '../services/auth.service';
import type { RegisterPayload, LoginPayload, UpdateUsernamePayload, UpdateEmailPayload, UpdatePasswordPayload } from '../api/auth.api';

export const AUTH_QUERY_KEY = ['authUser'];

export const useAuth = () => {
  const queryClient = useQueryClient();

  const { data: user, isLoading, isError } = useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: async () => {
      if (!authService.isAuthenticated()) return null;
      try {
        return await userService.getProfile();
      } catch {
        authService.logout();
        return null;
      }
    },
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  const registerMutation = useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user);
    },
  });

  const loginMutation = useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.setQueryData(AUTH_QUERY_KEY, null);
      queryClient.clear();
    },
  });

  const updateUsernameMutation = useMutation({
    mutationFn: (payload: UpdateUsernamePayload) => userService.updateUsername(payload),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, updatedUser);
    },
  });

  const updateEmailMutation = useMutation({
    mutationFn: (payload: UpdateEmailPayload) => userService.updateEmail(payload),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, updatedUser);
    },
  });

  const updatePasswordMutation = useMutation({
    mutationFn: (payload: UpdatePasswordPayload) => userService.updatePassword(payload),
  });

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    isError,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error,

    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,

    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,

    updateUsername: updateUsernameMutation.mutateAsync,
    isUpdatingUsername: updateUsernameMutation.isPending,
    updateUsernameError: updateUsernameMutation.error,

    updateEmail: updateEmailMutation.mutateAsync,
    isUpdatingEmail: updateEmailMutation.isPending,
    updateEmailError: updateEmailMutation.error,

    updatePassword: updatePasswordMutation.mutateAsync,
    isUpdatingPassword: updatePasswordMutation.isPending,
    updatePasswordError: updatePasswordMutation.error,
  };
};
