import { AuthClient } from "@dfinity/auth-client";
import { createContext, useContext, useEffect, useState } from "react";

export const InternetIdentityContext = createContext<{
  identity: any;
  login: () => void;
  logout: () => void;
  isAuthenticated: boolean;
}>({
  identity: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

export const InternetIdentityProvider = ({ children }: { children: React.ReactNode }) => {
  const [authClient, setAuthClient] = useState<AuthClient | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [identity, setIdentity] = useState<any>(null);

  useEffect(() => {
    AuthClient.create().then(async (client) => {
      setAuthClient(client);
      const isAuth = await client.isAuthenticated();
      setIsAuthenticated(isAuth);
      setIdentity(client.getIdentity());
    });
  }, []);

  const login = async () => {
    if (authClient) {
      await authClient.login({
        identityProvider: process.env.II_URL,
        onSuccess: () => {
          setIsAuthenticated(true);
          setIdentity(authClient.getIdentity());
        },
      });
    }
  };

  const logout = async () => {
    if (authClient) {
      await authClient.logout();
      setIsAuthenticated(false);
      setIdentity(null);
    }
  };

  return (
    <InternetIdentityContext.Provider value={{ identity, login, logout, isAuthenticated }}>
      {children}
    </InternetIdentityContext.Provider>
  );
};

export const useInternetIdentity = () => useContext(InternetIdentityContext);