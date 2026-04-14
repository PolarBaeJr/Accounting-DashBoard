import React, { createContext, useContext, useMemo, useState } from 'https://esm.sh/react@18.3.1';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Alex Lee',
    role: 'member',
    loggedIn: true,
  });

  const value = useMemo(
    () => ({
      user,
      loginAsAdmin: () => setUser({ name: 'Support Staff', role: 'admin', loggedIn: true }),
      logout: () => setUser({ name: '', role: 'guest', loggedIn: false }),
    }),
    [user]
  );

  return React.createElement(AuthContext.Provider, { value }, children);
}

export const useAuth = () => useContext(AuthContext);
