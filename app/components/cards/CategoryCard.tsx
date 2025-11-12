import { View, Text, Image, Pressable, Animated } from "react-native";
import { useRef } from "react";

export default function CategoryCard({
  title,
  image,
  onPress,
  imageOffset = 0,
}: {
  title: string;
  image: any;
  onPress?: () => void;
  imageOffset?: number;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 1.05,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale }],
      }}
      className="bg-cream border border-lightgreen rounded-3xl p-3 shadow-md w-11/12 max-w-sm mb-6"
    >
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className="w-full"
      >
        <View className="w-full h-44 rounded-2xl mb-3 overflow-hidden">
          <Image
            source={image}
            className="w-full h-52"
            resizeMode="cover"
            style={{ transform: [{ translateY: imageOffset }] }}
          />
        </View>
        <Text className="text-darkgreen text-xl font-semibold text-center">
          {title}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
