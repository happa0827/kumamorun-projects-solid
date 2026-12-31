import type { BetterAuthOptions } from "better-auth";

import { AUTH_LIMITS } from "../../shared/constants/auth";

export const authOptions = {
  appName: "Kumamorun Projects",

  emailAndPassword: {
    enabled: true,
    minPasswordLength: AUTH_LIMITS.password.min,
    maxPasswordLength: AUTH_LIMITS.password.max,
    autoSignIn: true,
  },

  advanced: {
    ipAddress: {
      ipAddressHeaders: ["cf-connecting-ip"],
    },
  },
} satisfies BetterAuthOptions;
