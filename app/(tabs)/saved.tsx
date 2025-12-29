import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { View, Text, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Saved = () => {
  return (
    <SafeAreaView className="bg-primary flex-1" edges={["top"]}>
      <Image source={images.bg} className="absolute z-0" />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 10,
        }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        <Text className="text-white text-2xl font-bold text-center mb-2">
          Saved Movies
        </Text>
        <Text className="text-light-300 text-sm text-center mb-10">
          Your favorite movies collection
        </Text>

        {/* Empty State */}
        <View className="flex-1 justify-center items-center py-20">
          <View className="bg-dark-200 rounded-full p-8 mb-6">
            <Image
              source={icons.save}
              className="size-16"
              tintColor="#AB8BFF"
            />
          </View>
          <Text className="text-white text-xl font-semibold mb-2">
            No Saved Movies Yet
          </Text>
          <Text className="text-light-300 text-center text-sm px-10">
            Start exploring and save your favorite movies to watch later
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Saved;
