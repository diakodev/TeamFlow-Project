import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../hooks/useAuth';
import { LayoutShell } from '../components/LayoutShell';
import { User, Mail, Lock, CheckCircle2 } from 'lucide-react';

const usernameSchema = yup.object().shape({
  username: yup.string().required('Username is required').trim(),
});

const emailSchema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required').trim(),
});

const passwordSchema = yup.object().shape({
  currentPassword: yup.string().required('Current password is required'),
  newPassword: yup.string().min(6, 'New password must be at least 6 characters').required('New password is required'),
});

export const ProfilePage: React.FC = () => {
  const { user, updateUsername, updateEmail, updatePassword } = useAuth();

  const [usernameMessage, setUsernameMessage] = useState<string | null>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);

  const [emailMessage, setEmailMessage] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const usernameForm = useForm({
    resolver: yupResolver(usernameSchema),
    values: { username: user?.username || '' },
  });

  const emailForm = useForm({
    resolver: yupResolver(emailSchema),
    values: { email: user?.email || '' },
  });

  const passwordForm = useForm({
    resolver: yupResolver(passwordSchema),
  });

  const onUpdateUsername = async (data: any) => {
    setUsernameMessage(null);
    setUsernameError(null);
    try {
      await updateUsername(data);
      setUsernameMessage('Username updated successfully');
    } catch (err: any) {
      setUsernameError(err.response?.data?.message || 'Failed to update username');
    }
  };

  const onUpdateEmail = async (data: any) => {
    setEmailMessage(null);
    setEmailError(null);
    try {
      await updateEmail(data);
      setEmailMessage('Email updated successfully');
    } catch (err: any) {
      setEmailError(err.response?.data?.message || 'Failed to update email');
    }
  };

  const onUpdatePassword = async (data: any) => {
    setPasswordMessage(null);
    setPasswordError(null);
    try {
      await updatePassword(data);
      setPasswordMessage('Password updated successfully');
      passwordForm.reset();
    } catch (err: any) {
      setPasswordError(err.response?.data?.message || 'Failed to update password');
    }
  };

  return (
    <LayoutShell>
      <div className="max-w-2xl mx-auto w-full space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-semibold border-b border-slate-100 pb-3">
            <User className="w-5 h-5 text-indigo-600" />
            <span>Change Username</span>
          </div>

          {usernameMessage && (
            <div className="p-3 bg-green-50 text-green-700 text-sm rounded-md flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{usernameMessage}</span>
            </div>
          )}
          {usernameError && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md">{usernameError}</div>
          )}

          <form onSubmit={usernameForm.handleSubmit(onUpdateUsername)} className="space-y-3">
            <div>
              <label htmlFor="profile-username" className="block text-sm font-medium text-slate-700 mb-1">
                Username
              </label>
              <input
                id="profile-username"
                type="text"
                {...usernameForm.register('username')}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
              {usernameForm.formState.errors.username && (
                <p className="text-xs text-red-500 mt-1">{usernameForm.formState.errors.username.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={usernameForm.formState.isSubmitting}
              className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-md text-sm hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              Update Username
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-semibold border-b border-slate-100 pb-3">
            <Mail className="w-5 h-5 text-indigo-600" />
            <span>Change Email</span>
          </div>

          {emailMessage && (
            <div className="p-3 bg-green-50 text-green-700 text-sm rounded-md flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{emailMessage}</span>
            </div>
          )}
          {emailError && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md">{emailError}</div>
          )}

          <form onSubmit={emailForm.handleSubmit(onUpdateEmail)} className="space-y-3">
            <div>
              <label htmlFor="profile-email" className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                {...emailForm.register('email')}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
              {emailForm.formState.errors.email && (
                <p className="text-xs text-red-500 mt-1">{emailForm.formState.errors.email.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={emailForm.formState.isSubmitting}
              className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-md text-sm hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              Update Email
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-semibold border-b border-slate-100 pb-3">
            <Lock className="w-5 h-5 text-indigo-600" />
            <span>Change Password</span>
          </div>

          {passwordMessage && (
            <div className="p-3 bg-green-50 text-green-700 text-sm rounded-md flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{passwordMessage}</span>
            </div>
          )}
          {passwordError && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md">{passwordError}</div>
          )}

          <form onSubmit={passwordForm.handleSubmit(onUpdatePassword)} className="space-y-3">
            <div>
              <label htmlFor="profile-current-password" className="block text-sm font-medium text-slate-700 mb-1">
                Current Password
              </label>
              <input
                id="profile-current-password"
                type="password"
                {...passwordForm.register('currentPassword')}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
              {passwordForm.formState.errors.currentPassword && (
                <p className="text-xs text-red-500 mt-1">
                  {passwordForm.formState.errors.currentPassword.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="profile-new-password" className="block text-sm font-medium text-slate-700 mb-1">
                New Password
              </label>
              <input
                id="profile-new-password"
                type="password"
                {...passwordForm.register('newPassword')}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
              {passwordForm.formState.errors.newPassword && (
                <p className="text-xs text-red-500 mt-1">
                  {passwordForm.formState.errors.newPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={passwordForm.formState.isSubmitting}
              className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-md text-sm hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              Update Password
            </button>
          </form>
        </div>
      </div>
    </LayoutShell>
  );
};
