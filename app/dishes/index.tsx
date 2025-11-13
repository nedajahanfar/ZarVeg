import { useState } from "react";
import { ScrollView } from "react-native";
import dishes from "../../data/tables/dishes_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";

const dishImages: Record<number, any> = {
  1: require("../../assets/dishes/Kuku-sabzi.jpg"),
  2: require("../../assets/dishes/Mirza-Ghasemi.jpg"),
  3: require("../../assets/dishes/Ash-Reshte.jpg"),
};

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
          />
        ))}
      </ScrollView>
    </Layout>
  );
}
