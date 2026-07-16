const STORAGE_KEYS = {
  TOKEN: "schoolfix_token",
  USER: "schoolfix_user",
  THEME: "schoolfix_theme",
  SETTINGS: "schoolfix_settings",
};

export const setItem = (key, value) => {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;
  } catch (error) {
    console.error("Storage Error:", error);
    return false;
  }
};

export const getItem = (key, defaultValue = null) => {
  try {
    const value = localStorage.getItem(key);

    if (!value) return defaultValue;

    return JSON.parse(value);
  } catch (error) {
    console.error("Storage Error:", error);
    return defaultValue;
  }
};

export const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error("Storage Error:", error);
    return false;
  }
};

export const clearStorage = () => {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error("Storage Error:", error);
    return false;
  }
};

export const saveToken = (token) => {
  return setItem(STORAGE_KEYS.TOKEN, token);
};

export const getToken = () => {
  return getItem(STORAGE_KEYS.TOKEN);
};

export const removeToken = () => {
  return removeItem(STORAGE_KEYS.TOKEN);
};

export const saveUser = (user) => {
  return setItem(STORAGE_KEYS.USER, user);
};

export const getUser = () => {
  return getItem(STORAGE_KEYS.USER);
};

export const removeUser = () => {
  return removeItem(STORAGE_KEYS.USER);
};

export const saveTheme = (theme) => {
  return setItem(STORAGE_KEYS.THEME, theme);
};

export const getTheme = () => {
  return getItem(STORAGE_KEYS.THEME, "light");
};

export const saveSettings = (settings) => {
  return setItem(
    STORAGE_KEYS.SETTINGS,
    settings
  );
};

export const getSettings = () => {
  return getItem(STORAGE_KEYS.SETTINGS, {});
};

export const logout = () => {
  removeToken();
  removeUser();
};

export { STORAGE_KEYS };

export default {
  STORAGE_KEYS,
  setItem,
  getItem,
  removeItem,
  clearStorage,
  saveToken,
  getToken,
  removeToken,
  saveUser,
  getUser,
  removeUser,
  saveTheme,
  getTheme,
  saveSettings,
  getSettings,
  logout,
};