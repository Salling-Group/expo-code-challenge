//import "@/global.css";
import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#000000",
    textSecondary: "#60646C",
    background: "#FFFFFF",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    border: "#DADADA",
    error: "#D32F2F",
    primary: "#208AEF",
    cardColor: "#C9C9C9",
    imageWrapper: "#E3E3E3",
  },

  dark: {
    text: "#FFFFFF",
    textSecondary: "#B0B4BA",
    background: "#000000",
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
    border: "#333333",
    error: "#EF5350",
    primary: "#E4EDED",
    cardColor: "#C9C9C9",
    imageWrapper: "#E3E3E3",
  },
} as const;

export type ThemeMode = keyof typeof Colors;
export type ThemeColor = keyof typeof Colors.light;

export const Fonts = Platform.select({
  default: {
    sans: "normal",
  },
});
