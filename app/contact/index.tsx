import { View, Text, TouchableOpacity, ScrollView, Linking } from "react-native";
import * as MailComposer from "expo-mail-composer";
import { GithubLogo, LinkedinLogo, Envelope } from "phosphor-react-native";
import Layout from "../components/Layout";
import { useLang } from "../context/LanguageContext";

export default function ContactScreen() {
  const { lang } = useLang();

  const t = {
    title: lang === "it" ? "Contattami 💌" : "Get in Touch 💌",
    message:
      lang === "it"
        ? "Se hai raccomandazioni o desideri collaborare con me, puoi sempre mandarmi una email!"
        : "If you have any recommendations or would like to collaborate with me, you can always send me an email!",
    button: lang === "it" ? "Invia Email" : "Send Email",
    projects: lang === "it" ? "Per vedere i miei altri progetti:" : "To view my other projects:",
    emailSubject: lang === "it" ? "Ciao da ZarVeg App" : "Hello from ZarVeg App",
    emailBody:
      lang === "it"
        ? "Ciao Neda, vorrei..."
        : "Hi Neda, I'd love to...",
  };

  const handleEmail = async () => {
    try {
      const available = await MailComposer.isAvailableAsync();

      if (available) {
        await MailComposer.composeAsync({
          recipients: ["nedajahanfar.dev@gmail.com"],
          subject: t.emailSubject,
          body: t.emailBody,
        });
        return;
      }

      alert(
        lang === "it"
          ? "Email non disponibile su questo dispositivo."
          : "Email is not available on this device. Please try from your phone."
      );

    } catch (error) {
      alert(
        lang === "it"
          ? "Impossibile inviare l'email."
          : "Unable to send email."
      );
    }
  };

  return (
    <Layout>
      <ScrollView
        className="flex-1 bg-cream"
        contentContainerStyle={{ alignItems: "center" }}
      >
        <View className="bg-white w-11/12 rounded-3xl shadow-md p-6 items-center mt-12 relative">
          <View className="mt-16" />

          <Text className="text-darkgreen text-2xl font-semibold mb-4 text-center">
            {t.title}
          </Text>

          <Text className="text-darkgreen text-base text-center mb-6">
            {t.message}
          </Text>

          <TouchableOpacity
            onPress={handleEmail}
            className="bg-darkgreen px-6 py-3 rounded-xl flex-row items-center mb-6"
          >
            <Envelope size={24} color="rgb(var(--color-cream))" />
            <Text className="text-cream text-lg font-semibold ml-2">
              {t.button}
            </Text>
          </TouchableOpacity>

          <Text className="text-darkgreen text-base font-semibold mb-3">
            {t.projects}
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
