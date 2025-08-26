import { getCookie } from "cookies-next";

export const getBaseUrl = (): string => {
  const fromEnv = process.env.NEXT_PUBLIC_API_URL;
  const normalized = fromEnv ? fromEnv.replace(/\/$/, "") : undefined;
  return normalized || "http://localhost:3333/v1";
};

export type AuthTokenGetter = () => string | undefined;

let authTokenGetter: AuthTokenGetter = () => {
  if (typeof window === "undefined") return undefined;
  try {
    return (
      (getCookie("access_token") as string | undefined) ||
      (getCookie("token") as string | undefined) ||
      undefined
    );
  } catch {
    return undefined;
  }
};

export const setAuthTokenGetter = (getter: AuthTokenGetter) => {
  authTokenGetter = getter;
};

export const getAuthToken = (): string | undefined => authTokenGetter();

export const API_ROUTES = {} as const;
