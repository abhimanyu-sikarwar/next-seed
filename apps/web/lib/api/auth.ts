// Authentication API Client
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3030';
const API_BASE_URL = `${BASE_URL}/api`;

export interface User {
  id: string;
  email: string;
  name: string;
  subscription: string;
  profilePicture?: string;
  isSuperAdmin: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  data?: {
    user: User;
    tokens: AuthTokens;
  };
  error?: string;
}

export interface VerifyTokenResponse {
  success: boolean;
  data?: {
    userId: string;
    email: string;
  };
  error?: string;
}

class AuthAPI {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Login response from API:', data);

      // The API returns { success: true, data: { user, tokens } }
      if (data.success && data.data) {
        const { user, tokens } = data.data;

        if (tokens) {
          this.setTokens(tokens);
        }

        if (user) {
          this.setUser(user);
        }

        return {
          success: true,
          data: {
            user,
            tokens
          }
        };
      }

      return {
        success: false,
        error: data.error || 'Login failed'
      };
    } catch (error: any) {
      console.error('Error logging in:', error);
      return {
        success: false,
        error: error.message || 'Failed to login',
      };
    }
  }

  async logout(): Promise<{ success: boolean }> {
    try {
      const token = this.getAccessToken();

      if (token) {
        await fetch(`${this.baseUrl}/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });
      }

      // Clear tokens and user data
      this.clearTokens();
      this.clearUser();

      return { success: true };
    } catch (error: any) {
      console.error('Error logging out:', error);
      this.clearTokens();
      this.clearUser();
      return { success: true }; // Still clear local data even if API call fails
    }
  }

  async verifyToken(token: string): Promise<VerifyTokenResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/auth/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error('Error verifying token:', error);
      return {
        success: false,
        error: error.message || 'Failed to verify token',
      };
    }
  }

  async refreshAccessToken(): Promise<{ success: boolean; accessToken?: string; error?: string }> {
    try {
      const refreshToken = this.getRefreshToken();

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await fetch(`${this.baseUrl}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success && data.data?.tokens) {
        this.setTokens(data.data.tokens);
        return { success: true, accessToken: data.data.tokens.accessToken };
      }

      throw new Error('Invalid response from refresh endpoint');
    } catch (error: any) {
      console.error('Error refreshing token:', error);
      return {
        success: false,
        error: error.message || 'Failed to refresh token',
      };
    }
  }

  // Token management
  setTokens(tokens: AuthTokens): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', tokens.accessToken);
      localStorage.setItem('refreshToken', tokens.refreshToken);
    }
  }

  getAccessToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('accessToken');
    }
    return null;
  }

  getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('refreshToken');
    }
    return null;
  }

  clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  }

  // User management
  setUser(user: User): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }

  getUser(): User | null {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  clearUser(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  isSuperAdmin(): boolean {
    const user = this.getUser();
    return user?.isSuperAdmin || false;
  }
}

export const authAPI = new AuthAPI();
