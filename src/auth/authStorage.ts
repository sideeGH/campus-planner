import * as SecureStore from 'expo-secure-store';

// SecureStore допускает в ключе только буквы, цифры, ".", "-" и "_"
const TOKEN_KEY = 'campus-planner.access-token';

export function saveToken(token: string): Promise<void> {
  return SecureStore.setItemAsync(TOKEN_KEY, token);
}

export function readToken(): Promise<string | null> {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export function removeToken(): Promise<void> {
  return SecureStore.deleteItemAsync(TOKEN_KEY);
}
