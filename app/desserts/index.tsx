import { useState } from "react";
import { ScrollView } from "react-native";
import desserts from "../../data/tables/desserts_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";

const dessertImages: Record<number, any> = {
  1: require("../../assets/desserts/shole-zard.gif"),
  2: require("../../assets/desserts/fereni.jpg"),
  3: require("../../assets/desserts/ranginak.jpg"),
};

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
        {filteredDesserts.map((item) => (
          <ItemCard
            key={item.id}
            title={item.name}
            subtitle={item.type}
            tags={item.tags}
            image={dessertImages[item.id]}
          />
        ))}
      </ScrollView>
    </Layout>
  );
}
