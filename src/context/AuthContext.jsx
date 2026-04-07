import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // In-memory auth state is enough for this UI assignment and keeps the demo backend-free.
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const register = async ({ name, email, password }) => {
    // Simulate a real request so loading states and toasts can be demonstrated.
    await wait(1400);
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((user) => user.email === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }

    setUsers((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        password,
      },
    ]);
  };

  const login = async ({ email, password }) => {
    // Keep login behavior aligned with the in-memory signup demo.
    await wait(1100);
    const normalizedEmail = email.trim().toLowerCase();
    const matchedUser = users.find((user) => user.email === normalizedEmail);

    if (!matchedUser || matchedUser.password !== password) {
      throw new Error('Invalid email or password. Try the demo signup flow first.');
    }

    setCurrentUser(matchedUser);
    return matchedUser;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const loginWithGoogle = async () => {
    await wait(900);

    // This is a frontend demo flow, so Google login seeds a mock account locally.
    const googleUser = {
      id: 'google-demo-user',
      name: 'Google User',
      email: 'google.user@example.com',
      password: '',
      provider: 'google',
    };

    setUsers((current) => {
      if (current.some((user) => user.email === googleUser.email)) {
        return current;
      }

      return [...current, googleUser];
    });

    setCurrentUser(googleUser);
    return googleUser;
  };

  const value = useMemo(
    () => ({
      currentUser,
      login,
      loginWithGoogle,
      logout,
      register,
      seededUsers: users,
    }),
    [currentUser, users],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return context;
}

function wait(duration) {
  // Small artificial delay helps loading states feel realistic during the demo.
  return new Promise((resolve) => {
    window.setTimeout(resolve, duration);
  });
}
