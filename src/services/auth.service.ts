import { api } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type {
  LoginRequest,
  LoginResponse,
  RefreshTokenResponse,
  RegisterRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "../types/auth";

export const login = async (data: LoginRequest) => {
  const response = await api.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, data);
  if (response.data?.access_token) {
    localStorage.setItem("access_token", response.data.access_token);
  }
  return response;
};

export const register = (data: RegisterRequest) => {
  return api.post(ENDPOINTS.AUTH.SIGNUP, data);
};

export const forgotPassword = (data: ForgotPasswordRequest) => {
  return api.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, data);
};

export const resetPassword = (data: ResetPasswordRequest) => {
  return api.post(ENDPOINTS.AUTH.RESET_PASSWORD, data);
};

/**
 * Renouvelle l'access_token en utilisant le cookie HttpOnly 'refresh_token'.
 * Le refresh_token n'est jamais stocké dans le localStorage.
 */
export const refreshToken = async () => {
  const response = await api.post<RefreshTokenResponse>(ENDPOINTS.AUTH.REFRESH);
  if (response.data?.access_token) {
    localStorage.setItem("access_token", response.data.access_token);
  }
  return response;
};

export const logout = async () => {
  try {
    return await api.post(ENDPOINTS.AUTH.LOGOUT);
  } finally {
    localStorage.removeItem("access_token");
  }
};

export const getCurrentUser = () => {
  return api.get(ENDPOINTS.AUTH.ME);
};
