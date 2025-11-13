import { View, Text, ImageBackground, Pressable } from "react-native";

export default function ItemCard({
  title,
  subtitle,
  tags,
  image,
  onPress,
}: {
  title: string;
  subtitle?: string;
  tags?: string[];
  image: any;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="rounded-3xl overflow-hidden w-11/12 self-center mb-6 shadow-md pb-6"
    >
      <ImageBackground
        source={image}
        resizeMode="cover"
        className="h-64 justify-between"
        imageStyle={{ borderRadius: 24 }}
      >
        <View className="absolute top-3 right-3 flex-row flex-wrap gap-2">
          {tags?.map((tag, i) => (
            <View key={i} className="bg-lightgreen/90 px-3 py-1 rounded-full">
              <Text className="text-darkgreen text-xs font-semibold">
                {tag}
              </Text>
            </View>
          ))}
        </View>

        <View className="absolute bottom-0 w-full h-28 bg-black/40 justify-end p-4 rounded-b-3xl">
          <Text className="text-cream text-xl font-semibold">{title}</Text>
          {subtitle && (
            <Text className="text-white font-semibold text-sm mt-1">{subtitle}</Text>
          )}
        </View>
      </ImageBackground>
    </Pressable>
  );
}
