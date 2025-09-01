export const NAVIGATION_STYLES = {
  ACTIVE:
    "px-4 py-2 font-bold border-b-2 border-indigo-600 text-indigo-800 cursor-pointer",
  INACTIVE: "px-4 py-2 text-gray-600 hover:text-indigo-600 cursor-pointer",
};

export const FEATURE_STYLES =
  "inline-block bg-indigo-900 text-white px-3 py-1 rounded-full text-xs mx-1";

export const FEEDBACK_STATUS_STYLES = {
  NEW: "px-3 py-1 rounded-lg bg-green-600 text-white text-sm font-semibold",
  IN_PROGRESS:
    "px-3 py-1 rounded-lg bg-yellow-900 text-white text-sm font-semibold",
  RESOLVED: "px-3 py-1 rounded-lg bg-blue-600 text-white text-sm font-semibold",
};

export const USER_ROLE_STYLES = {
  ADMIN: "px-3 py-1 rounded bg-red-600 text-white text-sm font-medium",
  EDITOR: "px-3 py-1 rounded bg-yellow-600 text-white text-sm font-medium",
  VIEWER: "px-3 py-1 rounded bg-green-600 text-white text-sm font-medium",
  GUEST: "px-3 py-1 rounded bg-gray-600 text-white text-sm font-medium",
};

export const APP_SETTINGS_STYLES = {
  ENABLED: "px-3 py-1 rounded bg-green-500 text-white text-sm font-medium",
  DISABLED: "px-3 py-1 rounded bg-gray-400 text-white text-sm font-medium",
};
