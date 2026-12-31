export const AUTH_LIMITS = {
  name: {
    min: 1,
    max: 50,
  },
  password: {
    min: 12,
    max: 128,
  },
} as const;
