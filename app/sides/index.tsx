import { useState } from "react";
import { ScrollView } from "react-native";
import sides from "../../data/tables/sides_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";

const sideImages: Record<number, any> = {
  1: require("../../assets/sides/masto-khiar.jpg"),
  2: require("../../assets/sides/zeyton-parvarde.jpg"),
  3: require("../../assets/sides/borani-esfenaj.jpg"),
};

export default function SidesScreen() {
  const [selected, setSelected] = useState("All");

  const filteredSides =
    selected === "All"
      ? sides
      : sides.filter((item) =>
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
        {filteredSides.map((item) => (
          <ItemCard
            key={item.id}
            title={item.name}
            subtitle={item.type}
            tags={item.tags}
            image={sideImages[item.id]}
          />
        ))}
      </ScrollView>
    </Layout>
  );
}
