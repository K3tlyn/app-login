import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState, useCallback } from "react";
import { AuthContext, User } from "./AuthContext";

interface AuthProviderProps {
  children: React.ReactNode;
}

const STORAGE_KEY = "@app_user";

export function AuthProvider({ children }: AuthProviderProps) {

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Carrega usuário salvo no AsyncStorage
   */
  const loadStoredUser = useCallback(async () => {
    try {
      const storedUser = await AsyncStorage.getItem(STORAGE_KEY);

      console.log("Usuário encontrado no storage:", storedUser);

      if (storedUser) {
        const parsedUser: User = JSON.parse(storedUser);
        setUser(parsedUser);
      }
    } catch (error) {
      console.log("Erro ao carregar usuário:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Executa quando o app inicia
   */
  useEffect(() => {
    loadStoredUser();
  }, [loadStoredUser]);

  /**
   * Login
   */
  async function login(email: string, name: string) {
    const newUser = { email, name };

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));

      console.log("Usuário salvo:", newUser);

      setUser(newUser);
    } catch (error) {
      console.log("Erro ao salvar usuário:", error);
    }
  }

  /**
   * Logout
   */
  async function logout() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setUser(null);
    } catch (error) {
      console.log("Erro ao remover usuário:", error);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}