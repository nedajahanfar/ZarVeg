import { TouchableOpacity, Text } from "react-native";
import { MotiView } from "moti";
import { useLang } from "../../context/LanguageContext";

export default function LanguageToggle() {
  const { lang, toggleLang } = useLang();
  const isItalian = lang === "it";

  return (
    <TouchableOpacity onPress={toggleLang} activeOpacity={0.7}>
      <MotiView
        className="w-16 h-8 bg-lightgreen rounded-full px-1 flex-row items-center"
        style={{ justifyContent: "flex-start" }}
      >
        <MotiView
          from={{
            translateX: isItalian ? 0 : 32,
          }}
          animate={{
            translateX: isItalian ? 32 : 0,
          }}
          transition={{
            type: "timing",
            duration: 250,
          }}
          className="w-6 h-6 bg-cream rounded-full shadow-md"
        />
      </MotiView>

      <Text className="text-cream text-xs mt-1 text-center">
        {isItalian ? "IT" : "EN"}
      </Text>
    </TouchableOpacity>
  );
}
