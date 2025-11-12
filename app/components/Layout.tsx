import { View } from "react-native";
import Header from "./common/Header";
import Footer from "./common/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <View className="flex-1 bg-cream">
      <Header />
      <View className="flex-1">{children}</View>
      <Footer />
    </View>
  );
}
