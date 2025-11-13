import { Stack } from "expo-router";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export default function RootLayout() {
  return (
    <LanguageProvider>
      <Stack />
    </LanguageProvider>
  );
}
