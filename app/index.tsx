import { ScrollView } from "react-native";
import Layout from "./components/Layout";
import CategoryCard from "./components/cards/CategoryCard";

export default function HomeScreen() {
  return (
    <Layout>
      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingVertical: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <CategoryCard
          title="Dishes"
          image={require("../assets/categories/dish.jpg")}
        />
        <CategoryCard
          title="Side Dishes"
          image={require("../assets/categories/sidedish.jpg")}
        />
        <CategoryCard
          title="Desserts"
          image={require("../assets/categories/dessert.jpg")}

        />
      </ScrollView>
    </Layout>
  );
}
