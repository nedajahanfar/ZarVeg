import { View, Text, Image, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Layout from "../../components/Layout";
import { useLang } from "../../context/LanguageContext";

import dishDetails from "../../../data/tables/dishes_details.json";
import dessertDetails from "../../../data/tables/desserts_details.json";
import sideDetails from "../../../data/tables/sides_details.json";

import dishImages from "../../../data/images/dishImages";
import dessertImages from "../../../data/images/dessertImages";
import sideImages from "../../../data/images/sideImages";

export default function DetailScreen() {
  const { id, type } = useLocalSearchParams();
  const { lang } = useLang(); 

  const numericId = Number(id);

  let item = null;
  let imageSource = null;

  switch (type) {
    case "dishes":
      item = dishDetails.find((x) => x.id === numericId);
      imageSource = dishImages[numericId];
      break;

    case "desserts":
      item = dessertDetails.find((x) => x.id === numericId);
      imageSource = dessertImages[numericId];
      break;

    case "sides":
      item = sideDetails.find((x) => x.id === numericId);
      imageSource = sideImages[numericId];
      break;
  }

  if (!item) {
    return (
      <Layout>
        <Text className="text-darkgreen text-center mt-20">
          {lang === "it" ? "Elemento non trovato." : "Item not found."}
        </Text>
      </Layout>
    );
  }

  const translated = item.it && lang === "it";

  const description = translated ? item.it.description : item.description;
  const ingredients = translated ? item.it.ingredients : item.ingredients;
  const howToCook = translated ? item.it.howToCook : item.howToCook;
  const funFact = translated ? item.it.funFact : item.funFact;

  return (
    <Layout>
      <ScrollView
        className="flex-1 bg-cream"
        contentContainerStyle={{ paddingTop: 40, alignItems: "center" }}
      >
        <View className="bg-white w-11/12 rounded-3xl shadow-md p-6 relative">

          <View className="absolute -top-10 right-6">
            <Image
              source={imageSource}
              className="w-32 h-32 rounded-2xl shadow-md border"
            />
          </View>

          <View className="mt-20" />

          <Text className="text-darkgreen text-3xl font-bold mb-2">
            {item.name}
          </Text>

          <Text className="text-lightgreen text-base italic mb-4">
            {item.type}
          </Text>

          <View className="h-px bg-lightgreen/40 w-full my-4" />

          <Text className="text-darkgreen text-lg leading-7 mb-6">
            {description}
          </Text>

          <Text className="text-darkgreen text-xl font-semibold mb-2">
            {lang === "it" ? "Ingredienti" : "Ingredients"}
          </Text>
          {ingredients.map((ingredient: string, index: number) => (
            <Text key={index} className="text-darkgreen text-base mb-1">
              • {ingredient}
            </Text>
          ))}

          <Text className="text-darkgreen text-xl font-semibold mt-6 mb-2">
            {lang === "it" ? "Come si prepara" : "How to Cook"}
          </Text>
          <Text className="text-darkgreen text-base leading-6 mb-6">
            {howToCook}
          </Text>

          <View className="bg-lightgreen/20 p-4 rounded-xl mt-2">
            <Text className="text-darkgreen font-semibold mb-1">
              {lang === "it" ? "Curiosità :" : "Fun Fact :"}
            </Text>
            <Text className="text-darkgreen">{funFact}</Text>
          </View>

        </View>
      </ScrollView>
    </Layout>
  );
}
