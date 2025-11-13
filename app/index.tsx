import { ScrollView } from "react-native";
import Layout from "./components/Layout";
import CategoryCard from "./components/cards/CategoryCard";
import { router } from "expo-router";
import { useLang } from "./context/LanguageContext";

export default function HomeScreen() {
  const { lang } = useLang();

  const t = {
    dishes: lang === "it" ? "Piatti" : "Dishes",
    sides: lang === "it" ? "Contorni" : "Side Dishes",
    desserts: lang === "it" ? "Dolci" : "Desserts",
  };

  return (
    <Layout>
      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingVertical: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <CategoryCard
          title={t.dishes}
          image={require("../assets/categories/dish.jpg")}
          onPress={() => router.push("/dishes")}
        />

        <CategoryCard
          title={t.sides}
          image={require("../assets/categories/sidedish.jpg")}
          onPress={() => router.push("/sides")}
        />

        <CategoryCard
          title={t.desserts}
          image={require("../assets/categories/dessert.jpg")}
          onPress={() => router.push("/desserts")}
        />
      </ScrollView>
    </Layout>
  );
}
