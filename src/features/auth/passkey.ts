import { authClient } from "./client";

export function registerPasskey(name?: string) {
  return authClient.passkey.addPasskey(name ? { name } : {});
}

export function signInWithPasskey() {
  return authClient.signIn.passkey();
}

export function listPasskeys() {
  return authClient.passkey.listUserPasskeys();
}

export function deletePasskey(id: string) {
  return authClient.passkey.deletePasskey({
    id,
  });
}

export function renamePasskey(id: string, name: string) {
  return authClient.passkey.updatePasskey({
    id,
    name,
  });
}

export type Passkey = NonNullable<Awaited<ReturnType<typeof listPasskeys>>["data"]>[number];
