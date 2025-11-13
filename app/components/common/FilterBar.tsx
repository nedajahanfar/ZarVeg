import { ScrollView, Pressable, Text, View } from "react-native";
import { useState } from "react";

export default function FilterBar({
  onFilter,
}: {
  onFilter?: (filter: string) => void;
}) {
  const [selected, setSelected] = useState("All");
  const filters = ["All", "Recommended", "Easy"];

  return (
    <View className="items-center my-3 pb-6">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 16,
        }}
      >
        {filters.map((filter) => {
          const isSelected = selected === filter;

          return (
            <Pressable
              key={filter}
              onPress={() => {
                setSelected(filter);
                onFilter?.(filter);
              }}
              className={`mx-1 px-5 py-2 rounded-full border`}
              style={{
                borderColor: isSelected ? "#386641" : "#A7C957",
                backgroundColor: isSelected ? "#386641" : "rgba(167,201,87,0.3)",
                minHeight: 38,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: isSelected ? "#F2E8CF" : "#386641",
                  fontWeight: "600",
                  fontSize: 14,
                }}
              >
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
