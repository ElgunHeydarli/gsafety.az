import React from 'react';

export interface LoginDataInterface {
  id: number;
  name: string;
  last_name: string;
  email: string;
  phone: string;
}

export interface AuthContextType {
  isAuth: boolean;
  user: LoginDataInterface | null;
  login: (userData: LoginDataInterface, token: string) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = React.useState<boolean>(true);
  const [user, setUser] = React.useState<LoginDataInterface | null>(null);
  const [isAuth, setIsAuth] = React.useState<boolean>(false);

  React.useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('tkn_gsv');
      const userData = localStorage.getItem('usr_gsv');

      if (token && userData) {
        setIsAuth(true);
        setUser(JSON.parse(userData));
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = (userData: LoginDataInterface, token: string) => {
    localStorage.setItem('tkn_gsv', token);
    localStorage.setItem('usr_gsv', JSON.stringify(userData));
    localStorage.removeItem('basketProducts');
    localStorage.removeItem('favProducts');
    setIsAuth(true);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('tkn_gsv');
    localStorage.removeItem('usr_gsv');
    setIsAuth(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuth, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
