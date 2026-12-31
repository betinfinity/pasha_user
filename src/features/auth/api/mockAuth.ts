import { User, UserRole, LoginCredentials, RegisterData, AuthTokens, ApiResponse } from '@/types';

/** Player shown by the After-login view switch. Also logs in with the password below. */
const demoUser: User = {
  id: '2',
  name: 'Regular User',
  username: 'testplayer1',
  phone: '+8801700000000', // made up
  email: 'user@example.com',
  role: UserRole.USER,
  isActive: true,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    name: 'Admin User',
    email: 'admin@example.com',
    role: UserRole.ADMIN,
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  demoUser,
];

// Passwords by user id (in real app, these would be hashed)
const mockPasswords: Record<string, string> = {
  '1': 'admin123',
  '2': 'user123',
};

/** Usernames ignore upper and lower case. An email works too. */
const findUser = (name: string) => {
  const wanted = name.toLowerCase();
  return mockUsers.find((u) => [u.username, u.email].some((v) => v?.toLowerCase() === wanted));
};

// Generate mock JWT token
function generateMockToken(user: User): string {
  const payload = {
    sub: user.id,
    username: user.username,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1 hour
    iat: Math.floor(Date.now() / 1000),
  };

  // In real app, this would be properly signed
  return `mock.${btoa(JSON.stringify(payload))}.signature`;
}

// Generate refresh token
function generateRefreshToken(user: User): string {
  const payload = {
    sub: user.id,
    type: 'refresh',
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7, // 7 days
    iat: Math.floor(Date.now() / 1000),
  };

  return `refresh.${btoa(JSON.stringify(payload))}.signature`;
}

/** Session of the demo player, without a login form. */
export const demoSession = (): { user: User; tokens: AuthTokens } => ({
  user: demoUser,
  tokens: {
    accessToken: generateMockToken(demoUser),
    refreshToken: generateRefreshToken(demoUser),
  },
});

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockAuthService = {
  async login(
    credentials: LoginCredentials
  ): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    await delay(800); // Simulate network delay

    const user = findUser(credentials.username);

    if (!user || credentials.password !== mockPasswords[user.id]) {
      throw {
        response: {
          status: 401,
          data: {
            success: false,
            message: 'Invalid username or password',
            data: null,
          },
        },
      };
    }

    if (!user.isActive) {
      throw {
        response: {
          status: 403,
          data: {
            success: false,
            message: 'Account is deactivated',
            data: null,
          },
        },
      };
    }

    const tokens: AuthTokens = {
      accessToken: generateMockToken(user),
      refreshToken: generateRefreshToken(user),
    };

    return {
      success: true,
      message: 'Login successful',
      data: { user, tokens },
    };
  },

  async register(userData: RegisterData): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    await delay(1000);

    // Check if user already exists
    const existingUser = findUser(userData.username);
    if (existingUser) {
      throw {
        response: {
          status: 400,
          data: {
            success: false,
            message: 'User with this username already exists',
            data: null,
          },
        },
      };
    }

    // Validate password confirmation
    if (userData.password !== userData.confirmPassword) {
      throw {
        response: {
          status: 400,
          data: {
            success: false,
            message: 'Password confirmation does not match',
            data: null,
          },
        },
      };
    }

    // Create new user
    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      name: userData.username,
      username: userData.username,
      phone: userData.phone,
      currency: userData.currency,
      role: UserRole.USER,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockUsers.push(newUser);
    mockPasswords[newUser.id] = userData.password;

    const tokens: AuthTokens = {
      accessToken: generateMockToken(newUser),
      refreshToken: generateRefreshToken(newUser),
    };

    return {
      success: true,
      message: 'Registration successful',
      data: { user: newUser, tokens },
    };
  },

  async refreshToken(refreshToken: string): Promise<ApiResponse<AuthTokens>> {
    await delay(300);

    try {
      // Extract payload from refresh token
      const parts = refreshToken.split('.');
      if (parts.length !== 3 || !parts[1]) {
        throw new Error('Invalid token format');
      }

      const payload = JSON.parse(atob(parts[1]));

      // Check if token is expired
      if (Date.now() / 1000 > payload.exp) {
        throw new Error('Refresh token expired');
      }

      // Find user
      const user = mockUsers.find((u) => u.id === payload.sub);
      if (!user) {
        throw new Error('User not found');
      }

      const tokens: AuthTokens = {
        accessToken: generateMockToken(user),
        refreshToken: generateRefreshToken(user),
      };

      return {
        success: true,
        message: 'Token refreshed',
        data: tokens,
      };
    } catch (error) {
      throw {
        response: {
          status: 401,
          data: {
            success: false,
            message: 'Invalid refresh token',
            data: null,
          },
        },
      };
    }
  },

  async getCurrentUser(token: string): Promise<ApiResponse<User>> {
    await delay(200);

    try {
      // Extract payload from access token
      const parts = token.split('.');
      if (parts.length !== 3 || !parts[1]) {
        throw new Error('Invalid token format');
      }

      const payload = JSON.parse(atob(parts[1]));

      // Check if token is expired
      if (Date.now() / 1000 > payload.exp) {
        throw new Error('Token expired');
      }

      // Find user
      const user = mockUsers.find((u) => u.id === payload.sub);
      if (!user) {
        throw new Error('User not found');
      }

      return {
        success: true,
        message: 'User found',
        data: user,
      };
    } catch (error) {
      throw {
        response: {
          status: 401,
          data: {
            success: false,
            message: 'Invalid token',
            data: null,
          },
        },
      };
    }
  },

  async logout(): Promise<ApiResponse<null>> {
    await delay(200);

    return {
      success: true,
      message: 'Logged out successfully',
      data: null,
    };
  },
};
