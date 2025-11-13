import { SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";
import Header from "./common/Header";
import Footer from "./common/Footer";

export default function Layout({ children }: any) {
  return (
    <SafeAreaView
      style={{ flex: 1 }}
      className="bg-cream"
      edges={["bottom"]}  
    >
      <Header />

      <View style={{ flex: 1 }}>
        {children}
      </View>

      <Footer />
    </SafeAreaView>
  );
}
