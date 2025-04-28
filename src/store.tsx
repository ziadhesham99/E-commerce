import { create } from 'zustand';
import Cookies from 'js-cookie';
import axios from 'axios';

interface IsLoggedInStore {
  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
}

export const useIsLoggedIn = create<IsLoggedInStore>(set => ({
  isLoggedIn: Cookies.get('isLoggedIn') === 'true',
  setIsLoggedIn: isLoggedIn => {
    Cookies.set('isLoggedIn', `${isLoggedIn}`, { expires: 30 });
    set({ isLoggedIn: isLoggedIn });
  },
}));

interface LanguageStore {
  language: string;
  setLanguage: (lang: string) => void;
}

export const useLanguageStore = create<LanguageStore>(set => ({
  language: Cookies.get('i18next'),
  setLanguage: lang => set({ language: lang }),
}));

type darkMode = {
  isDarkMode: boolean;
};
type darkModeAction = {
  toggleDarkMode: (isDarkMode: darkMode['isDarkMode']) => void;
};

export const useDarkMode = create<darkMode & darkModeAction>(set => ({
  isDarkMode: JSON.parse(localStorage.getItem('darkMode') || 'false'), // Initialize from localStorage
  toggleDarkMode: () =>
    set(state => {
      const newDarkMode = !state.isDarkMode; // Toggle the current state
      localStorage.setItem('darkMode', JSON.stringify(newDarkMode)); // Persist in localStorage
      return { isDarkMode: newDarkMode }; // Update the state
    }),
}));

type sideMenuState = {
  isActive: boolean;
};
type sideMenuAction = {
  toggleSideMenu: (isActive: sideMenuState['isActive']) => void;
};
export const useSideMenuState = create<sideMenuState & sideMenuAction>(set => ({
  isActive: false,
  toggleSideMenu: isActive => set(() => ({ isActive: isActive })),
}));

interface AuthState {
  refreshToken: string | null;
  saveRefreshToken: (token: string) => void;
  loadRefreshToken: () => void;
  deleteRefreshToken: () => void;
  login: (username: string, password: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>(set => ({
  refreshToken: null,

  // Save refresh token to cookies and update state
  saveRefreshToken: (token: string) => {
    Cookies.set('refreshToken', token, {
      expires: 30,
      secure: true,
      sameSite: 'strict',
    });
    set({ refreshToken: token });
  },

  // Load refresh token from cookies on app start
  loadRefreshToken: () => {
    const savedToken = Cookies.get('refreshToken');
    if (savedToken) {
      set({ refreshToken: savedToken });
    }
  },

  // Delete refresh token from cookies and reset state
  deleteRefreshToken: () => {
    Cookies.remove('refreshToken');
    set({ refreshToken: null });
  },

  // Login function to authenticate and retrieve the refresh token from API
  login: async (email: string, password: string) => {
    try {
      const response = await axios.post(api + '/auth/login', {
        email,
        password,
      });

      // Assuming the API response contains a refresh token in `response.data.refreshToken`
      const token = response.data.refreshToken;
      set({ refreshToken: token });
      Cookies.set('refreshToken', token, { expires: 30 }); // Save to cookies
    } catch (error) {
      console.error('Login failed:', error);
    }
  },
}));
type accessTokenState = {
  accessToken: string;
};
type AccessTokenAction = {
  changeAccessToken: (isActive: accessTokenState['accessToken']) => void;
};
export const useAccessToken = create<accessTokenState & AccessTokenAction>(
  set => ({
    accessToken: '',
    changeAccessToken: accessToken => set(() => ({ accessToken: accessToken })),
  }),
);

interface IdState {
  userId: string | null;
  setUserId: (id: string) => void;
  clearUserId: () => void;
}

export const useIdStore = create<IdState>(set => ({
  userId: Cookies.get('userId') || null, // Load the userId from cookies when initializing
  setUserId: id => {
    Cookies.set('userId', id, { expires: 7 }); // Store the id in cookies for 7 days
    set({ userId: id });
  },
  clearUserId: () => {
    Cookies.remove('userId'); // Remove the id from cookies
    set({ userId: null });
  },
}));
export const api = 'https://colt-outgoing-starfish.ngrok-free.app';
