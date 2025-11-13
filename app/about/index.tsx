import { View, Text, Image, ScrollView, Linking } from "react-native";
import Layout from "../components/Layout";

export default function AboutScreen() {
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
            About the Author
          </Text>


          <View className="h-px bg-lightgreen/40 w-3/4 my-4" />

          <Text className="text-darkgreen text-base text-center leading-6 px-4">

            Hey everyone! I’m <Text className="font-bold">Aida</Text> — a 
            front-end developer and the creator of <Text className="font-bold">ZarVeg</Text>. 
            This project is my final project for <Text className="font-bold">Harvard’s CS50</Text> course 
            and it comes from a very personal place.

            {"\n\n"}

            I’m Iranian, and in my culture we have many rich and delicious 
            <Text className="font-bold"> vegetarian dishes</Text>.  
            When I became vegetarian myself, I searched for Persian vegetarian recipes…  
            but most results were Indian dishes, and finding Persian ones was surprisingly 
            difficult.  
            So I decided to create my own <Text className="font-bold">vegetarian recipe collection</Text>.

            {"\n\n"}

            The name <Text className="font-bold">ZarVeg</Text> comes from two parts:  
            <Text className="font-bold">Zar / Zarin</Text> meaning *golden*,  
            and <Text className="font-bold">Veg</Text> for *vegetable*.  
            Together they mean <Text className="font-bold italic">“Golden Vegetable”</Text> —  
            which is why the logo is a golden leaf.

            {"\n\n"}

            The design of the app is inspired by a tourism project I worked on,  
            and this section is styled after my{" "}
            <Text className="font-bold underline text-medgreen" onPress={() => Linking.openURL("https://dev.to/nedajahanfar")}>
              Dev.to profile
            </Text>{" "}
            — with a floating circular picture above a clean white card.
            {"\n\n"}

            The app is also fully available in Italian!  
            I live in Italy, and many of my wonderful Italian friends were curious 
            to try Persian cuisine — so… voilà! 💛

            {"\n\n"}

            I hope you enjoy exploring these recipes!
            {"\n\n"}

            <Text
              className="text-medgreen font-bold underline"
              onPress={() =>
                Linking.openURL("https://github.com/nedajahanfar/ZarVeg")
              }
            >
              View the public GitHub repository for ZarVeg here.
            </Text>
          </Text>

        </View>
      </ScrollView>
    </Layout>
  );
}
