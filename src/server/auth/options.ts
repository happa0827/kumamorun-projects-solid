import { passkey } from "@better-auth/passkey";

import type { BetterAuthOptions } from "better-auth";

import { AUTH_LIMITS } from "../../shared/constants/auth";

const appName = "Kumamorun Projects";

export function createAuthOptions(baseURL: string) {
  const url = new URL(baseURL);

  return {
    appName,

    emailAndPassword: {
      enabled: true,
      minPasswordLength: AUTH_LIMITS.password.min,
      maxPasswordLength: AUTH_LIMITS.password.max,
      autoSignIn: true,
    },

    account: {
      accountLinking: {
        disableImplicitLinking: true,
      },
    },

    advanced: {
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"],
      },
    },

    plugins: [
      passkey({
        rpID: url.hostname,
        rpName: appName,
        origin: url.origin,
      }),
    ],
  } satisfies BetterAuthOptions;
}
