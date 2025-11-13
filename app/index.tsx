import { ScrollView } from "react-native";
import Layout from "./components/Layout";
import CategoryCard from "./components/cards/CategoryCard";
import { router } from "expo-router";

export default function HomeScreen() {
;

  return (
    <Layout>
      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingVertical: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <CategoryCard
          title="Dishes"
          image={require("../assets/categories/dish.jpg")}
          onPress={() => router.push("/dishes")}
        />
        <CategoryCard
          title="Side Dishes"
          image={require("../assets/categories/sidedish.jpg")}
          onPress={() => router.push("sides" as any )}
        />
        <CategoryCard
          title="Desserts"
          image={require("../assets/categories/dessert.jpg")}
          onPress={() => router.push("/desserts" as any)}
        />
      </ScrollView>
    </Layout>
  );
}

