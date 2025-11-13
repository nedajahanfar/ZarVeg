import { View, Text, Image, ScrollView, Linking } from "react-native";
import Layout from "../components/Layout";
import { useLang } from "../context/LanguageContext";

export default function AboutScreen() {
  const { lang } = useLang();

  const t = {
    title: lang === "it" ? "Chi è l'Autrice" : "About the Author",

    paragraph: lang === "it"
      ? `Ciao a tutti! Sono Aida — una sviluppatrice front-end e la creatrice di ZarVeg.
Questo progetto è il mio progetto finale del corso CS50 di Harvard e nasce da un’idea molto personale.

Sono iraniana, e nella mia cultura abbiamo tantissimi piatti vegetariani ricchi e deliziosi.
Quando sono diventata vegetariana, ho cercato ricette persiane vegetariane… ma la maggior parte dei risultati erano piatti indiani. Trovare quelli persiani era sorprendentemente difficile.
Così ho deciso di creare la mia raccolta di ricette vegetariane persiane.

Il nome "ZarVeg" viene da due parti:
“Zar / Zarin” significa *dorato*,
e “Veg” sta per *vegetale*.
Insieme significano “Verdura Dorata” — ed è per questo che il logo è una foglia dorata.

Il design dell’app è ispirato ad un progetto turistico su cui ho lavorato, e questa sezione riprende lo stile del mio profilo Dev.to — con un'immagine circolare in evidenza sopra una card pulita e bianca.

L’app è disponibile anche in italiano!
Vivo in Italia, e molte persone intorno a me erano curiose di provare la cucina persiana — quindi… voilà! 💛

Spero che ti divertirai ad esplorare queste ricette!`
      : `Hey everyone! I’m Aida — a front-end developer and the creator of ZarVeg.
This project is my final project for Harvard’s CS50 course and it comes from a very personal place.

I’m Iranian, and in my culture we have many rich and delicious vegetarian dishes.
When I became vegetarian myself, I searched for Persian vegetarian recipes… but most results were Indian dishes, and finding Persian ones was surprisingly difficult.
So I decided to create my own vegetarian recipe collection.

The name "ZarVeg" comes from two parts:
"Zar / Zarin" meaning *golden*,
and "Veg" for *vegetable*.
Together they mean “Golden Vegetable” — which is why the logo is a golden leaf.

The design of the app is inspired by a tourism project I worked on, and this section is styled after my Dev.to profile — with a floating circular picture above a clean white card.

The app is also fully available in Italian!
I live in Italy, and many of my wonderful Italian friends were curious to try Persian cuisine — so… voilà! 💛

I hope you enjoy exploring these recipes!`,

    devto: lang === "it" ? "profilo Dev.to" : "Dev.to profile",
    github: lang === "it" ? "Qui trovi la repository GitHub pubblica di ZarVeg." : "View the public GitHub repository for ZarVeg here."
  };

  return (
    <Layout>
      <ScrollView
        className="flex-1 bg-cream"
        contentContainerStyle={{ alignItems: "center", paddingVertical: 60 }}
      >
        <View className="bg-white w-11/12 rounded-3xl shadow-md p-6 items-center relative mt-12">
          
          <View className="absolute -top-16 z-10">
            <Image
              source={require("../../assets/profile/profile.png")}
              className="w-32 h-32 rounded-full border-4 border-cream"
            />
          </View>

          <View className="absolute -top-16 w-32 h-32 rounded-full bg-cream z-0" />

          <View className="mt-20" />

          <Text className="text-darkgreen text-2xl font-semibold mt-2">
            {t.title}
          </Text>

          <View className="h-px bg-lightgreen/40 w-3/4 my-4" />

          <Text className="text-darkgreen text-base text-center leading-6 px-4">
            {t.paragraph}

            {"\n\n"}

            <Text
              className="font-bold underline text-medgreen"
              onPress={() => Linking.openURL("https://dev.to/nedajahanfar")}
            >
              {t.devto}
            </Text>

            {"\n\n"}

            <Text
              className="text-medgreen font-bold underline"
              onPress={() =>
                Linking.openURL("https://github.com/nedajahanfar/ZarVeg")
              }
            >
              {t.github}
            </Text>
          </Text>

        </View>
      </ScrollView>
    </Layout>
  );
}
