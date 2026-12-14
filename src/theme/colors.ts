import { ThemeColors, ThemeName } from '../types/theme';

export const palettes: Record<ThemeName, ThemeColors> = {
  light: {
    background: '#f0f2f5',
    card: '#ffffff',
    header: '#ffffff',
    text: '#1a1a1a',
    textSecondary: '#555555',
    border: '#cccccc',
    inputBackground: '#ffffff',
    placeholder: '#888888',
    primary: '#1565c0',
    success: '#2e7d32',
    danger: '#c62828',
    onAccent: '#ffffff',
  },
  dark: {
    background: '#121212',
    card: '#1e1e1e',
    header: '#1e1e1e',
    text: '#f2f2f2',
    textSecondary: '#b0b0b0',
    border: '#444444',
    inputBackground: '#2a2a2a',
    placeholder: '#8a8a8a',
    primary: '#1976d2',
    success: '#2e7d32',
    danger: '#c62828',
    onAccent: '#ffffff',
  },
};
