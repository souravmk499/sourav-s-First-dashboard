import { User, LoginCredentials, SignupCredentials } from '@/types/user';

const STORAGE_KEY = 'netflix_auth_users';
const CURRENT_USER_KEY = 'netflix_current_user';

// Initialize users storage if it doesn't exist
const initializeStorage = (): void => {
  if (typeof window !== 'undefined' && !localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }
};

// Get all users from localStorage
const getUsers = (): Array<{ email: string; password: string; user: User }> => {
  if (typeof window === 'undefined') return [];
  initializeStorage();
  const usersJson = localStorage.getItem(STORAGE_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
};

// Save users to localStorage
const saveUsers = (users: Array<{ email: string; password: string; user: User }>): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

// Get current user from localStorage
export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const userJson = localStorage.getItem(CURRENT_USER_KEY);
  return userJson ? JSON.parse(userJson) : null;
};

// Save current user to localStorage
const saveCurrentUser = (user: User | null): void => {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

// Login user
export const loginUser = async (credentials: LoginCredentials): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const users = getUsers();
        const userData = users.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );

        if (userData) {
          saveCurrentUser(userData.user);
          resolve(userData.user);
        } else {
          reject(new Error('Invalid email or password'));
        }
      } catch (error) {
        reject(error);
      }
    }, 500); // Simulate API delay
  });
};

// Signup user
export const signupUser = async (credentials: SignupCredentials): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const users = getUsers();
        
        // Check if user already exists
        const existingUser = users.find((u) => u.email === credentials.email);
        if (existingUser) {
          reject(new Error('User with this email already exists'));
          return;
        }

        // Create new user
        const newUser: User = {
          id: Date.now().toString(),
          email: credentials.email,
          name: credentials.name || credentials.email.split('@')[0],
        };

        // Save user (in production, password should be hashed)
        users.push({
          email: credentials.email,
          password: credentials.password, // In production, this should be hashed
          user: newUser,
        });

        saveUsers(users);
        saveCurrentUser(newUser);
        resolve(newUser);
      } catch (error) {
        reject(error);
      }
    }, 500); // Simulate API delay
  });
};

// Logout user
export const logoutUser = (): void => {
  saveCurrentUser(null);
};
