import { useState } from "react";
import { ScrollView } from "react-native";
import sides from "../../data/tables/sides_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";
import sideImages from "../../data/images/sideImages";
import { router } from "expo-router";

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
        {filteredSides.map((side) => (
          <ItemCard
            key={side.id}
            title={side.name}
            subtitle={side.type}
            tags={side.tags}
            image={sideImages[side.id]}
            onPress={() => router.push(`/details/sides/${side.id}`)}
          />
        ))}
      </ScrollView>
    </Layout>
  );
}
