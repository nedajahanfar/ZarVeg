import { useState } from "react";
import { ScrollView } from "react-native";
import desserts from "../../data/tables/desserts_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";
import dessertImages from "../../data/images/dessertImages";
import { router } from "expo-router";

export default function DessertsScreen() {
  const [selected, setSelected] = useState("All");

  const filteredDesserts =
    selected === "All"
      ? desserts
      : desserts.filter((item) =>
          item.tags.some(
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
        {filteredDesserts.map((dessert) => (
          <ItemCard
            key={dessert.id}
            title={dessert.name}
            subtitle={dessert.type}
            tags={dessert.tags}
            image={dessertImages[dessert.id]}
            onPress={() => router.push(`/details/desserts/${dessert.id}`)}
          />
        ))}
      </ScrollView>
    </Layout>
  );
}
