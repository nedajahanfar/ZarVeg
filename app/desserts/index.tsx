import { useState } from "react";
import { ScrollView } from "react-native";
import desserts from "../../data/tables/desserts_summary.json";
import Layout from "./../components/Layout";
import ItemCard from "./../components/cards/ItemCard";
import FilterBar from "./../components/common/FilterBar";
import dessertImages from "../../data/images/dessertImages";
import { router } from "expo-router";
import { useLang } from "../context/LanguageContext";

export default function DessertsScreen() {
  const [selected, setSelected] = useState("All");
  const { lang } = useLang();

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
        {filteredDesserts.map((dessert) => {
          const translated = lang === "it" ? dessert.it : dessert;

          return (
            <ItemCard
              key={dessert.id}
              title={translated.name}
              subtitle={translated.type}
              tags={translated.tags}
              image={dessertImages[dessert.id]}
              onPress={() => router.push(`/details/desserts/${dessert.id}`)}
            />
          );
        })}
      </ScrollView>
    </Layout>
  );
}
