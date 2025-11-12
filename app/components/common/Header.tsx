import { View, Image } from "react-native";

export default function Header() {
  return (
    <View className="flex-row items-center justify-start bg-medgreen border-b border-t h-20">
      <View className="w-36 h-17 justify-center">
        <Image
          source={require("../../../assets/logo/Logo.png")}
          className="w-full h-full"
          resizeMode="contain"
        />
      </View>
    </View>
  );
}
