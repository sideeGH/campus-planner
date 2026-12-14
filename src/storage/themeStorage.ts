import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeName } from '../types/theme';

export const THEME_STORAGE_KEY = '@campus-planner/theme';

function isThemeName(value: unknown): value is ThemeName {
  return value === 'light' || value === 'dark';
}

export async function loadTheme(): Promise<ThemeName | null> {
  try {
    const value = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    return isThemeName(value) ? value : null;
  } catch (error) {
    console.warn('Не удалось прочитать тему из AsyncStorage', error);
    return null;
  }
}

export async function saveTheme(theme: ThemeName): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn('Не удалось сохранить тему в AsyncStorage', error);
  }
}
