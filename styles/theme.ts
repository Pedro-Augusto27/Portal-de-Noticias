import { Platform } from "react-native";

export const COLORS = {
  background: "#f0f8ff", // aliceblue (global.css)
  surface: "#ffffff",
  sidebarBg: "#f7f7f7",
  headerBg: "#0099ff",
  primary: "#007bff",
  primaryDark: "#0056b3",
  cta: "#ff5722",
  text: "#333333",
  textMuted: "#666666",
  border: "#dddddd",
  white: "#ffffff",
  overlay: "rgba(0, 0, 0, 0.52)",
};

export const FONTS = {
  serif: Platform.select({
    ios: "Georgia",
    android: "serif",
    default: "'Times New Roman', Times, serif",
  }),
};
