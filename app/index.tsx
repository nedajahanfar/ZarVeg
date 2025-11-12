import { Text, View } from "react-native";
import Layout from "./components/Layout";

export default function HomeScreen() {
  return (
    <Layout>
      <View className="flex-1 items-center justify-center">
        <Text className="text-lg text-pink-700">Welcome to Zarveg 🌸</Text>
      </View>
    </Layout>
  );
}
