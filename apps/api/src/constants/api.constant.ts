export const API_ROUTE_PREFIX = 'api';
export const API_VERSION_V1 = 'v1';

export const API_PATHS = {
  AUTH: {
    ROOT: `${API_ROUTE_PREFIX}/${API_VERSION_V1}/auth`,
    SIGN_UP: 'sign-up',
    LOGIN: 'login',
    GOOGLE: 'google',
    LOGOUT: 'logout',
    PROFILE: 'profile',
  },
  HEALTH: {
    ROOT: `${API_ROUTE_PREFIX}/${API_VERSION_V1}/health`,
  },
} as const;
