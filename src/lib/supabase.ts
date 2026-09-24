import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL;

const supabasePublishableKey =
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl) {
  throw new Error(
    "Falta EXPO_PUBLIC_SUPABASE_URL en el archivo .env"
  );
}

if (!supabasePublishableKey) {
  throw new Error(
    "Falta EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY en el archivo .env"
  );
}

/*
 * En móvil usamos AsyncStorage.
 *
 * En web usamos localStorage, pero tenemos que comprobar
 * antes que "window" existe porque Expo Router también
 * ejecuta código en Node durante el renderizado web.
 */
const webStorage = {
  getItem: async (key: string) => {
    if (typeof window === "undefined") {
      return null;
    }

    return window.localStorage.getItem(key);
  },

  setItem: async (
    key: string,
    value: string
  ) => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      key,
      value
    );
  },

  removeItem: async (key: string) => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.removeItem(key);
  },
};

const storage =
  Platform.OS === "web"
    ? webStorage
    : AsyncStorage;

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  {
    auth: {
      storage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);