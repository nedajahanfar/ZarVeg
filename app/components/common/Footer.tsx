import { View, TouchableOpacity } from "react-native";
import { House, PenNib, Envelope } from "phosphor-react-native";

export default function Footer() {

  return (
    <View className="items-center mb-5">
      <View className="flex-row justify-around items-center bg-medgreen border px-6 py-4 rounded-full w-11/12 max-w-md">
        <TouchableOpacity onPress={() => console.log("go to home")}>
          <House size={26} color="rgb(var(--color-cream))"/>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => console.log("go to about author")}>
          <PenNib size={26} color="rgb(var(--color-cream))" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => console.log("go to contact page")}>
          <Envelope size={26} color="rgb(var(--color-cream))"/>
        </TouchableOpacity>
      </View>
    </View>
  );
}
