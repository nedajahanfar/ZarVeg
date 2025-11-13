import { View, Text, TouchableOpacity, ScrollView, Linking } from "react-native";
import * as MailComposer from "expo-mail-composer";
import { GithubLogo, LinkedinLogo, Envelope } from "phosphor-react-native";
import Layout from "../components/Layout";

export default function ContactScreen() {
const handleEmail = async () => {
  try {
    const available = await MailComposer.isAvailableAsync();

    if (available) {
      await MailComposer.composeAsync({
        recipients: ["nedajahanfar.dev@gmail.com"],
        subject: "Hello from ZarVeg App",
        body: "Hi Neda, I'd love to...",
      });
      return;
    }

    alert("Email is not available on this device. Please try from your phone.");

  } catch (error) {
    alert("Unable to send email. Please try on a real device.");
  }
};


  return (
   <Layout>
    <ScrollView
      className="flex-1 bg-cream"
      contentContainerStyle={{ alignItems: "center"}}
    >
      <View className="bg-white w-11/12 rounded-3xl shadow-md p-6 items-center mt-12 relative">
        <View className="mt-16" />

        <Text className="text-darkgreen text-2xl font-semibold mb-4 text-center">
          Get in Touch 💌
        </Text>

        <Text className="text-darkgreen text-base text-center mb-6">
          If you have any recommendations or would like to  
          collaborate with me, you can always send me an email!
        </Text>

        <TouchableOpacity
          onPress={handleEmail}
          className="bg-darkgreen px-6 py-3 rounded-xl flex-row items-center mb-6"
        >
          <Envelope size={24} color="rgb(var(--color-cream))" />
          <Text className="text-cream text-lg font-semibold ml-2">
            Send Email
          </Text>
        </TouchableOpacity>

        <Text className="text-darkgreen text-base font-semibold mb-3">
          To view my other projects:
        </Text>

        <View className="flex-row justify-center space-x-5 mt-1 gap-6">
          <TouchableOpacity
            onPress={() => Linking.openURL("https://github.com/nedajahanfar")}
            className="p-3 rounded-full bg-coral/30"
          >
            <GithubLogo size={32} color="rgb(var(--color-darkgreen))" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://www.linkedin.com/in/nedajahanfar/")
            }
            className="p-3 rounded-full bg-coral/30"
          >
            <LinkedinLogo size={32} color="rgb(var(--color-darkgreen))" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  </Layout>
  );
}
