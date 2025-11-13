import { useState } from "react";
import { ScrollView } from "react-native";
import sides from "../../data/tables/sides_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";
import sideImages from "../../data/images/sideImages";
import { router } from "expo-router";
import { useLang } from "../context/LanguageContext";

export default function SidesScreen() {
  const [selected, setSelected] = useState("All");
  const { lang } = useLang();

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
        {filteredSides.map((side) => {
          const translated = lang === "it" ? side.it : side;

          return (
            <ItemCard
              key={side.id}
              title={translated.name}
              subtitle={translated.type}
              tags={translated.tags}
              image={sideImages[side.id]}
              onPress={() => router.push(`/details/sides/${side.id}`)}
            />
          );
        })}
      </ScrollView>
    </Layout>
  );
}
