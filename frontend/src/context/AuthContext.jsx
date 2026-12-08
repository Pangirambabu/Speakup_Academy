import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const USERS_KEY = 'speakup_demo_users';
const SESSION_KEY = 'speakup_demo_session';

const DEFAULT_DEMO_USER = {
  id: 'demo-student-1',
  fullName: 'Ananya Reddy',
  email: 'ananya@speakup.demo',
  password: 'Password123',
  role: 'student',
  level: 'Beginner',
  learningLanguage: 'English + Telugu',
  learningGoal: 'Speak English confidently in college, daily life, and interviews',
  dailyGoalMinutes: 25,
  joinedAt: '2026-01-15',
};

const DEFAULT_DEMO_ADMIN = {
  id: 'demo-admin-1',
  fullName: 'SpeakUp Admin',
  email: 'admin@speakup.demo',
  password: 'AdminPassword123',
  role: 'admin',
  level: 'Advanced',
  learningLanguage: 'English + Telugu',
  learningGoal: 'Manage SpeakUp Academy curriculum & student progress',
  dailyGoalMinutes: 30,
  joinedAt: '2026-01-01',
};

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!parsed.some((u) => u.email === DEFAULT_DEMO_USER.email)) {
      parsed.unshift(DEFAULT_DEMO_USER);
    }
    if (!parsed.some((u) => u.email === DEFAULT_DEMO_ADMIN.email)) {
      parsed.push(DEFAULT_DEMO_ADMIN);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(parsed));
    return parsed;
  } catch {
    return [DEFAULT_DEMO_USER];
  }
}

function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());

  const saveSession = (userObj, remember = true) => {
    const safeUser = {
      id: userObj.id,
      fullName: userObj.fullName,
      email: userObj.email,
      role: userObj.role || 'student',
      level: userObj.level || 'Beginner',
      learningLanguage: userObj.learningLanguage || 'English + Telugu',
      learningGoal: userObj.learningGoal || 'Speak English confidently every day',
      dailyGoalMinutes: userObj.dailyGoalMinutes || 25,
      joinedAt: userObj.joinedAt || new Date().toISOString().slice(0, 10),
    };
    setUser(safeUser);
    if (remember) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
      localStorage.removeItem(SESSION_KEY);
    }
    return safeUser;
  };

  const login = ({ email, password, remember = true }) => {
    const users = getStoredUsers();
    const match = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!match) {
      return { ok: false, error: 'Invalid email or password. Try the demo student button below!' };
    }
    saveSession(match, remember);
    return { ok: true };
  };

  const loginAsDemo = () => {
    getStoredUsers();
    saveSession(DEFAULT_DEMO_USER, true);
    return { ok: true };
  };

  const loginAsDemoAdmin = () => {
    getStoredUsers();
    saveSession(DEFAULT_DEMO_ADMIN, true);
    return { ok: true };
  };

  const getAllDemoUsers = () =>
    getStoredUsers().map(({ password: _pw, ...safe }) => safe);

  const register = ({ fullName, email, password, level }) => {
    const users = getStoredUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, error: 'An account with this email already exists in demo storage.' };
    }
    const newUser = {
      id: `student-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      level: level || 'Beginner',
      dailyGoalMinutes: 25,
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    saveSession(newUser, true);
    return { ok: true };
  };

  const resetDemoPassword = (email, newPassword) => {
    const users = getStoredUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (idx === -1) {
      return { ok: false, error: 'No demo account found with that email address.' };
    }
    users[idx] = { ...users[idx], password: newPassword };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { ok: true };
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    if (localStorage.getItem(SESSION_KEY)) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    } else {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    }
    const users = getStoredUsers();
    const nextUsers = users.map((u) => (u.email === user.email ? { ...u, ...updates } : u));
    localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        loginAsDemo,
        loginAsDemoAdmin,
        getAllDemoUsers,
        register,
        resetDemoPassword,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
