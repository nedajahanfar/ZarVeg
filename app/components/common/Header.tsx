import { View, Image } from "react-native";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  return (
    <View className="flex-row items-center justify-between bg-medgreen border-b border-t h-20 px-4">

      <View className="w-36 h-17 justify-center">
        <Image
          source={require("../../../assets/logo/Logo.png")}
          className="w-full h-full"
          resizeMode="contain"
        />
      </View>
      <LanguageToggle />
    </View>
  );
}

