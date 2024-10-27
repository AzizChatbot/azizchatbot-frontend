import { JWTAuthConfig, createJWTAuthProvider } from "next-jwt-auth";
import { useContext } from "react";
import { LoggedInUser } from "../types/Auth";

export const authConfig: JWTAuthConfig = {
  apiBaseUrl: process.env.NEXT_PUBLIC_BACKEND_URL || "",
  user: {
    property: "user",
  },
  accessToken: {
    property: "access.token",
    expireTimeProperty: "access.expiresAt",
  },
  refreshToken: {
    property: "refresh.token",
    expireTimeProperty: "refresh.expiresAt",
  },
  endpoints: {
    login: { url: "/auth/login/password", method: "post" },
    logout: { url: "/auth/logout", method: "post" },
    refresh: { url: "/auth/refresh-token", method: "post" },
    user: { url: "/profile", method: "get" },
  },
  pages: {
    login: { url: "/auth/login" },
  },
  unauthorizedStatusCode: 401,
  userFetchIntervalMS: 5000,
};

export const { JWTAuthContext, JWTAuthProvider } =
  createJWTAuthProvider<LoggedInUser>();

export const useJWTAuthContext = () => {
  const context = useContext(JWTAuthContext);

  if (!context) {
    throw new Error("JWTAuthContext not found, please check the provider");
  }

  return context;
};
