// axiosInstance.ts
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';

export const useInstance = () => {
  const baseurl = 'https://gsafety.166tech.com/api/';
  const instance = axios.create({
    baseURL: baseurl,
  });

  const { logout } = useAuth();

  instance.interceptors.response.use(
    response => response,
    error => {
      if (error.response && error.response.status === 401) {
        window.location.href = '/sign-in';
        logout();
      }
      return Promise.reject(error);
    },
  );
};
