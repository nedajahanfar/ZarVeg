import { View, TouchableOpacity } from "react-native";
import { House, PenNib, Envelope } from "phosphor-react-native";
import { router } from "expo-router";

export default function Footer() {
  return (
    <View className="items-center mb-5">
      <View className="flex-row justify-around items-center bg-medgreen border px-6 py-4 rounded-full w-11/12 max-w-md">
        <TouchableOpacity onPress={() => router.push("/")}>
          <House size={26} color="rgb(var(--color-cream))" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/about")}>
          <PenNib size={26} color="rgb(var(--color-cream))" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/contact")}>
          <Envelope size={26} color="rgb(var(--color-cream))" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
