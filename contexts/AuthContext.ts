import { createContext } from "react";

export type User = {
  name: string;
  email: string;
};

export type AuthContextData = {
  user: User | null;
  login: (email: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextData>({
  user: null,
  login: async () => {},
  logout: async () => {},
  isLoading: true,
});