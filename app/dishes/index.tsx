import { useState } from "react";
import { ScrollView } from "react-native";
import dishes from "../../data/tables/dishes_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";
import dishImages from "../../data/images/dishImages";
import { router } from "expo-router";

export default function DishesScreen() {
  const [selected, setSelected] = useState("All");

  const filteredDishes =
    selected === "All"
      ? dishes
      : dishes.filter((dish) =>
          dish.tags.some(
            (tag) => tag.toLowerCase() === selected.toLowerCase()
          )
        );

  return (
    <Layout>
      <FilterBar onFilter={setSelected} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100,
          alignItems: "center",
        }}
      >
        {filteredDishes.map((dish) => (
          <ItemCard
            key={dish.id}
            title={dish.name}
            subtitle={dish.type}
            tags={dish.tags}
            image={dishImages[dish.id]}
            onPress={() => router.push(`/details/dishes/${dish.id}`)}
          />
        ))}
      </ScrollView>
    </Layout>
  );
}
